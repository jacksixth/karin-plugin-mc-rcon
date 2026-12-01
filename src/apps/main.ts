import {
  afterColon,
  config,
  isValidHost,
  isValidPort,
  mcMotd,
  rconClient,
  saveConfig,
  takeArg,
  time,
} from "@/utils"
import karin, {
  segment,
  type Elements,
  type Message,
} from "node-karin"
/**
 * 群主/群管理员或机器人主人（qqbot 拿不到 QQ 号的 admin 列表，只能用群身份）
 */
const isOwner = (e: Message) => {
  const role = "role" in e.sender ? e.sender.role : undefined
  return role === "owner" || role === "admin" || e.isMaster
}
const isQQBot = (e: Message) => e.bot.adapter.protocol === "qqbot"

const markdownText = (text: string) =>
  text.trim().replace(/[\\`*_~[\]<>#!|]/g, "\\$&")
    .replace(/^([ \t]*)([-+])(?=[ \t-]|$)/gm, "$1\\$2")
    .replace(/^([ \t]*\d+)([.)])(?=[ \t])/gm, "$1\\$2")

const markdownQuote = (text: string) =>
  `> ${markdownText(text).replace(/\r?\n/g, "\n> ")}`

const replyMarkdown = (e: Message, markdown: string) =>
  e.reply([segment.markdown(markdown)])

const reply = (e: Message, text: string, markdown?: string) =>
  isQQBot(e) ? replyMarkdown(e, markdown ?? markdownText(text)) : e.reply(text, { reply: true })

const replyUsage = (e: Message, ...commands: string[]) =>
  reply(
    e,
    `❌ 用法：${commands.join(" 或 ")}`,
    `❌ **用法**：${commands.map((command) => `\`${command}\``).join(" 或 ")}`
  )

const sendForward = async (e: Message, msgs: Elements[][]) => {
  await e.bot.sendMsg(
    e.contact,
    msgs.map((list) =>
      segment.node(e.bot.account.selfId, e.bot.account.name, list)
    )
  )
}

const serverStatusMarkdown = (
  address: string,
  data: NonNullable<Awaited<ReturnType<typeof mcMotd>>>
) =>
  [
    data.favicon && `![服务器图标 #64px #64px](<${data.favicon}>)`,
    `- **地址**：${markdownText(address)}`,
    "- **状态**：🟢 在线",
    `- **版本**：${data.type === "java" ? "Java 版" : "基岩版"} · ${markdownText(data.version)}`,
    `- **在线人数**：**${data.players.online} / ${data.players.max}**`,
    data.description?.trim() && `\n${markdownQuote(data.description)}`,
  ].filter(Boolean).join("\n")
//motd查询 #motd <主机:端口> 或 #motd <主机> <端口>
const motdReg = /^[#/]?motd(?:\s+([\s\S]*))?$/i
export const motd = karin.command(
  motdReg,
  async (e) => {
    const regRes = e.msg.match(motdReg)
    if (!regRes) return
    // 尖括号只是标记，去掉后按 host:port / host port 解析
    const m = (regRes[1] ?? "")
      .replace(/[<>]/g, "")
      .trim()
      .match(/^([a-z0-9.-]+)(?::(\d+)|\s+(\d+))$/i)
    if (!m) {
      return replyUsage(e, "#motd <主机> <端口>", "#motd <主机:端口>")
    }
    const [, host, colonPort, spacePort] = m
    const port = colonPort || spacePort

    // 合法性校验
    if (!isValidHost(host)) {
      return reply(e, "❌ 无效的主机名格式")
    }
    if (!isValidPort(port)) {
      return reply(e, "❌ 端口号需在 1-65535 之间")
    }
    const data = await mcMotd(host, parseInt(port, 10)).catch(() => undefined)
    if (!data) {
      return reply(e, "❌ 获取服务器状态失败，可能是服务器未开启。")
    }
    if (isQQBot(e)) {
      return replyMarkdown(e, `## 🎮 Minecraft 服务器状态\n\n${serverStatusMarkdown(`${host}:${port}`, data)}`)
    }
    const msgList: Elements[] = [
      segment.text(data.type + " " + data.version + "\n"),
    ]
    if (data.favicon) msgList.push(segment.image(data.favicon))
    msgList.push(
      segment.text(data.players.online + "/" + data.players.max + "\n")
    )
    if (data.description) msgList.push(segment.text(data.description + "\n"))
    await e.bot.sendMsg(e.contact, msgList)
  },
  {
    name: "mc-rcon-motd", // 插件名称
    log: true,
  }
)
//列出所有服务器信息（伪造转发消息防刷屏） #server list
let isListing = false
export const listServer = karin.command(
  /^[#/]?(?:server list|服务器状态)$/i,
  async (e) => {
    const _config = config()
    if (isListing) {
      return reply(e, "❌ 已经正在查询服务器详情了，请耐心等待")
    }
    if (_config.servers.length === 0) {
      return reply(e, "❌ 服务器列表为空")
    }

    isListing = true
    try {
      const qqbot = isQQBot(e)
      const msgs: Elements[][] = []
      const sections = ["## 🎮 Minecraft 服务器列表"]
      const unavailable = "获取服务器信息失败，可能是服务器已关闭"
      for (const element of _config.servers) {
        const address = `${element.host}:${element.port}`
        const title = `### ${markdownText(element.alias)}`
        const msgList: Elements[] = [segment.text(`${element.alias} ${address}\n`)]
        const motd = await mcMotd(element.host, parseInt(element.port)).catch(() => undefined)
        if (!motd) {
          if (qqbot) {
            sections.push(`${title}\n\n- **地址**：${markdownText(address)}\n- **状态**：⚪ ${unavailable}`)
          } else {
            msgs.push([...msgList, segment.text(unavailable + "\n")])
          }
          continue
        }

        if (motd.favicon) msgList.push(segment.image(motd.favicon))
        if (motd.description) msgList.push(segment.text(motd.description + "\n"))
        msgList.push(segment.text(
          `服务器版本：${motd.type} ${motd.version}\n服务器人数:${motd.players.online}/${motd.players.max}\n`
        ))
        const rcon = new rconClient(element.host, element.rconPort, element.password)
        let onlinePlayers = ""
        try {
          const players = afterColon(await rcon.send("list"))
          if (players) {
            msgList.push(segment.text("在线玩家：" + players + "\n"))
            onlinePlayers = `\n\n**在线玩家**：${markdownText(players)}`
          }
        } catch {
          msgList.push(segment.text("获取在线玩家数据失败\n"))
          onlinePlayers = "\n\n*获取在线玩家数据失败*"
        }
        if (qqbot) {
          sections.push(`${title}\n\n${serverStatusMarkdown(address, motd)}${onlinePlayers}`)
        } else {
          msgs.push(msgList)
        }
      }
      if (qqbot) {
        return await replyMarkdown(e, sections.join("\n\n"))
      }
      await sendForward(e, msgs)
    } finally {
      isListing = false
    }
  },
  {
    name: "mc-rcon-listServer", // 插件名称
    log: true,
  }
)
// 向单个/所有服务器发送 RCON 命令（管理员专属） #rcon <服务器别名|ALL> <命令>
const rconReg = /^[#/](?:rcon|发送命令)(?:\s+([\s\S]*))?$/i
let isSending = false
export const rcon = karin.command(
  rconReg,
  async (e) => {
    if (!isOwner(e)) {
      return reply(e, "❌ 你没有权限使用该命令（需要群主/管理员或机器人主人）")
    }
    if (isSending) {
      return reply(e, "❌ 已有命令正在执行，请等待当前命令完成")
    }
    const regRes = e.msg.match(rconReg)
    if (!regRes) return
    const [alias, rest] = takeArg(regRes[1] ?? "")
    // 命令部分整体被尖括号包裹时去掉标记
    const commend = rest.trim().replace(/^<([\s\S]*)>$/, "$1").trim()
    if (!alias || !commend) {
      return replyUsage(e, "#rcon <服务器别名|ALL> <命令>")
    }
    const _config = config()
    isSending = true
    try {
      if (alias === "ALL") {
        const msgs: Elements[][] = []
        const sections = ["## 🛠️ 批量 RCON 执行结果", `**命令**：${markdownText(commend)}`]
        for (const element of _config.servers) {
          const msgList: Elements[] = [
            segment.text(`${element.alias} 执行命令：${commend}\n`),
          ]
          const rcon = new rconClient(
            element.host,
            element.rconPort,
            element.password
          )
          let result: string
          try {
            const output = await rcon.send(commend)
            msgList.push(segment.text(`✅ 执行结果：${output}\n`))
            result = `✅ 执行成功\n\n${markdownQuote(output || "无返回内容")}`
          } catch (error) {
            msgList.push(segment.text(`❌ 执行失败:${error}\n`))
            result = `❌ 执行失败\n\n${markdownQuote(String(error))}`
          }
          sections.push(`### ${markdownText(element.alias)}\n\n${result}`)
          msgs.push(msgList)
        }
        if (isQQBot(e)) {
          if (!msgs.length) sections.push("当前没有配置服务器。")
          return await replyMarkdown(e, sections.join("\n\n"))
        }
        await sendForward(e, msgs)
        return
      }
      const findServer = _config.servers.find((item) => item.alias === alias)
      if (!findServer) {
        return reply(
          e,
          "❌ 不存在该服务器，当前存在服务器" +
            _config.servers.map((item) => item.alias).join(",")
        )
      }
      const rcon = new rconClient(
        findServer.host,
        findServer.rconPort,
        findServer.password
      )
      try {
        const output = await rcon.send(commend)
        return reply(e, `✅ ${findServer.alias} 执行成功：${output}`,
          `## ✅ ${markdownText(findServer.alias)} · 执行成功\n\n${markdownQuote(output || "无返回内容")}`)
      } catch (error) {
        return reply(e, `❌ ${findServer.alias} 执行失败:${error}`,
          `## ❌ ${markdownText(findServer.alias)} · 执行失败\n\n${markdownQuote(String(error))}`)
      }
    } finally {
      isSending = false
    }
  },
  {
    name: "mc-rcon-rcon", // 插件名称
    log: true,
  }
)
//申请加入服务器白名单（需管理员审批） #apply <服务器别名> <mc昵称>
const applyReg = /^[#/](?:apply|申请)(?:\s+([\s\S]*))?$/i
export const apply = karin.command(
  applyReg,
  async (e) => {
    const regRes = e.msg.match(applyReg)
    if (!regRes) return
    const [alias, rest] = takeArg(regRes[1] ?? "")
    const [nick] = takeArg(rest)
    if (!alias || !nick) {
      return replyUsage(e, "#apply <服务器别名> <mc昵称>")
    }
    const _config = config()
    const server = _config.servers.find((item) => item.alias === alias)
    if (!server) {
      return reply(
        e,
        "❌ 不存在该服务器，当前存在服务器：" +
          _config.servers.map((item) => item.alias).join(",")
      )
    }
    if (
      _config.requests.some(
        (item) => item.alias === alias && item.nick === nick
      )
    ) {
      return reply(e, "❌ 该昵称已提交过申请，等待管理员审批")
    }
    _config.requests.push({
      id: e.sender.userId,
      nick,
      alias,
      time: time(),
    })
    saveConfig(_config)
    return reply(e, "✅ 已提交白名单申请，等待管理员审批")
  },
  {
    name: "mc-rcon-apply", // 插件名称
    log: true,
  }
)
//白名单申请列表（群主/群管理员或机器人主人） #req
const reqReg = /^[#/](?:req|申请列表)$/i
export const reqList = karin.command(
  reqReg,
  async (e) => {
    if (!isOwner(e)) {
      return reply(e, "❌ 你没有权限使用该命令（需要群主/管理员或机器人主人）")
    }
    const _config = config()
    if (_config.requests.length === 0) {
      return reply(e, "✅ 当前没有待审批的白名单申请")
    }
    const qqbot = isQQBot(e)
    const entries = _config.requests.map((item, index) => {
      const entry = `${item.nick} @ ${item.alias}（${item.time}）`
      return `${index + 1}. ${qqbot ? markdownText(entry) : entry}`
    }).join("\n")
    if (qqbot) {
      return replyMarkdown(e, `## 📋 待审批白名单申请\n\n${entries}\n\n**通过**：\`#ok <序号>\` · **拒绝**：\`#no <序号>\``)
    }
    return reply(e, `待审批白名单申请：\n${entries}\n#ok <序号> 通过，#no <序号> 拒绝`)
  },
  {
    name: "mc-rcon-req", // 插件名称
    log: true,
  }
)
//通过白名单申请（群主/群管理员或机器人主人） #ok <序号>
const okReg = /^[#/](?:ok|通过)(?:\s+([\s\S]*))?$/i
export const approve = karin.command(
  okReg,
  async (e) => {
    if (!isOwner(e)) {
      return reply(e, "❌ 你没有权限使用该命令（需要群主/管理员或机器人主人）")
    }
    const regRes = e.msg.match(okReg)
    if (!regRes) return
    const [num] = takeArg(regRes[1] ?? "")
    if (!num) return replyUsage(e, "#ok <序号>")
    const _config = config()
    const index = Number(num) - 1
    const item = _config.requests[index]
    if (!item) {
      return reply(e, "❌ 序号不存在，请先发送 #req 查看申请列表")
    }
    const server = _config.servers.find((s) => s.alias === item.alias)
    if (!server) {
      _config.requests.splice(index, 1)
      saveConfig(_config)
      return reply(e, "❌ 对应服务器已被删除，申请已移除")
    }
    const rcon = new rconClient(
      server.host,
      server.rconPort,
      server.password
    )
    try {
      const res = await rcon.send(`whitelist add ${item.nick}`)
      _config.requests.splice(index, 1)
      saveConfig(_config)
      return reply(e, `✅ 已通过 ${item.nick} 的申请：${res}`)
    } catch (error) {
      // 失败时保留申请，方便重试
      return reply(e, `❌ 通过失败：${error}`)
    }
  },
  {
    name: "mc-rcon-ok", // 插件名称
    log: true,
  }
)
//拒绝白名单申请（群主/群管理员或机器人主人） #no <序号>
const noReg = /^[#/](?:no|拒绝)(?:\s+([\s\S]*))?$/i
export const reject = karin.command(
  noReg,
  async (e) => {
    if (!isOwner(e)) {
      return reply(e, "❌ 你没有权限使用该命令（需要群主/管理员或机器人主人）")
    }
    const regRes = e.msg.match(noReg)
    if (!regRes) return
    const [num] = takeArg(regRes[1] ?? "")
    if (!num) return replyUsage(e, "#no <序号>")
    const _config = config()
    const index = Number(num) - 1
    const item = _config.requests[index]
    if (!item) {
      return reply(e, "❌ 序号不存在，请先发送 #req 查看申请列表")
    }
    _config.requests.splice(index, 1)
    saveConfig(_config)
    return reply(e, `✅ 已拒绝 ${item.nick} 的申请`)
  },
  {
    name: "mc-rcon-no", // 插件名称
    log: true,
  }
)
//查看/移除服务器白名单（群主/群管理员或机器人主人） #wl <服务器别名> [del <昵称>]
const wlReg = /^[#/](?:wl|白名单)(?:\s+([\s\S]*))?$/i
export const wl = karin.command(
  wlReg,
  async (e) => {
    if (!isOwner(e)) {
      return reply(e, "❌ 你没有权限使用该命令（需要群主/管理员或机器人主人）")
    }
    const regRes = e.msg.match(wlReg)
    if (!regRes) return
    const [alias, rest] = takeArg(regRes[1] ?? "")
    // 可选 del <昵称>
    const delMatch = rest.match(/^(?:del|删除|移除)(?:\s+([\s\S]*))?$/i)
    const [del] = takeArg(delMatch?.[1] ?? "")
    if (!alias || (delMatch && !del)) {
      return replyUsage(e, "#wl <服务器别名> [del <昵称>]")
    }
    const _config = config()
    const server = _config.servers.find((item) => item.alias === alias)
    if (!server) {
      return reply(
        e,
        "❌ 不存在该服务器，当前存在服务器：" +
          _config.servers.map((item) => item.alias).join(",")
      )
    }
    const rcon = new rconClient(
      server.host,
      server.rconPort,
      server.password
    )
    try {
      if (del) {
        const res = await rcon.send(`whitelist remove ${del}`)
        return reply(e, `✅ 已移出白名单：${res}`)
      }
      const names = afterColon(await rcon.send("whitelist list"))
      return reply(
        e,
        `✅ ${server.alias} 白名单：${names || "空"}`,
        `## 📋 ${markdownText(server.alias)} · 白名单\n\n${names ? markdownQuote(names) : "当前白名单为空。"}`
      )
    } catch (error) {
      return reply(e, `❌ 操作失败：${error}`)
    }
  },
  {
    name: "mc-rcon-wl", // 插件名称
    log: true,
  }
)
//命令列表
// 查看命令帮助 #help
export const help = karin.command(
  /^[#/](?:help|帮助)$/i,
  async (e) => {
    const helpList = [
      {
        cmd: "#motd <主机> <端口>",
        desc: "查询Minecraft服务器状态（支持Java/基岩版，也支持 <主机:端口>）",
      },
      {
        cmd: "#(server list|服务器状态)",
        desc: "列出所有服务器信息（含在线玩家）",
      },
      {
        cmd: "#(rcon|发送命令) <服务器别名|ALL> <命令>",
        desc: "发送RCON命令（群主/群管理员或机器人主人）",
      },
      {
        cmd: "#(apply|申请) <服务器别名> <mc昵称>",
        desc: "申请加入服务器白名单（需管理员审批）",
      },
      {
        cmd: "#(req|申请列表)",
        desc: "查看待审批的白名单申请（群主/群管理员或机器人主人）",
      },
      {
        cmd: "#(ok|通过) <序号> / #(no|拒绝) <序号>",
        desc: "通过/拒绝白名单申请（群主/群管理员或机器人主人）",
      },
      {
        cmd: "#(wl|白名单) <服务器别名> [del <昵称>]",
        desc: "查看/移除服务器白名单（群主/群管理员或机器人主人）",
      },
    ]

    if (isQQBot(e)) {
      const lines = [
        "## 🎮 Minecraft 服务器管理",
        ...helpList.map(({ cmd, desc }) => `\`${cmd}\`\n\n${markdownText(desc)}`),
        "**提示**：支持 `#` 和 `/` 前缀。尖括号可省略；参数含空格时请保留，如 `#apply <生存服 A> Steve`。",
      ]
      return replyMarkdown(e, lines.join("\n\n"))
    }

    const msg = ["❄️ Minecraft 服务器管理插件命令列表 ❄️\n"]
    msg.push("================================")

    helpList.forEach((item, index) => {
      msg.push(`${index + 1}. ${item.cmd}`)
      msg.push(`   ➤ ${item.desc}\n`)
    })

    msg.push("================================")
    msg.push("提示：<> 为必填参数（可不输入尖括号），# 和 / 均可作前缀")
    msg.push("提示：参数含空格时请用尖括号包裹，如 #apply <生存服 A> Steve")
    msg.push("#rcon 需要群主/群管理员或机器人主人权限")

    await sendForward(e, [[segment.text(msg.join("\n"))]])
  },
  {
    name: "mc-rcon-help",
    log: true,
  }
)

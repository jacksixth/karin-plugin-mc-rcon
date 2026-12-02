# karin-plugin-mc-rcon

karin 插件，使用 ts 开发。
需要搭配 [karin](https://karin.fun/) 使用。

## 安装

1. 安装该插件
   - `包管理器` 可以通过 `pnpm add karin-plugin-mc-rcon@latest -w` 安装
   - `使用编译产物` 可以 clone 该仓库的 build 分支 `git clone --depth=1 -b build https://github.com/jacksixth/karin-plugin-mc-rcon.git ./plugins/karin-plugin-mc-rcon/`，然后通过运行 `pnpm install --filter=karin-plugin-mc-rcon` 安装
2. 运行 `npx karin .`
3. 在 karin web 界面的插件页签中配置该插件
4. 保存配置后即可使用

## 功能

QQBot 适配器直接发送 Markdown 消息，需要使用支持 Markdown 的 QQ 客户端。

所有需要 rcon 的命令均只支持 java 版我的世界 且服务器需开启 rcon 功能

白名单相关命令需要服务器开启白名单功能，server.properties 中的 `white-list` 需要为 `true`（详见下文）

命令里的 `<>` 表示必填参数（尖括号可加可不加）；服务器别名含空格时请用尖括号包起来，如 `#apply <生存服 A> Steve`

| 命令语法                                         | 功能描述                                                     | 状态 |
| ------------------------------------------------ | ------------------------------------------------------------ | ---- |
| `#motd <主机:端口>` `<br>` `#motd <主机> <端口>` | 查询 Minecraft 服务器状态（支持 Java/基岩版）                | ✅    |
| `#(server list\|服务器状态)`                     | 列出服务器的别名、地址、图标、描述、版本、在线人数和玩家列表 | ✅    |
| `#(rcon\|发送命令) <服务器别名\|ALL> <命令>`     | 向单个/所有服务器发送 RCON 命令（群主/群管理员或机器人主人） | ✅    |
| `#(apply\|申请) <服务器别名> <mc昵称>`           | 申请加入服务器白名单（需管理员审批后才会写入服务器白名单）   | ✅    |
| `#(req\|申请列表)`                               | 查看待审批的白名单申请（群主/群管理员或机器人主人）          | ✅    |
| `#(ok\|通过) <序号>` / `#(no\|拒绝) <序号>`      | 通过 / 拒绝白名单申请（群主/群管理员或机器人主人）           | ✅    |
| `#(wl\|白名单) <服务器别名> [del <昵称>]`        | 查看服务器白名单 / 移出某个昵称（群主/群管理员或机器人主人） | ✅    |
|                                                  | 连接[鹊桥 mod](https://queqiao-docs.pages.dev/)              | 🚧    |
| `#(help\|帮助)`                                  | 查看本插件所有命令                                           | ✅    |

## Minecraft 服务端开启 RCON 与白名单

以下配置适用于 Java 版服务端（原版 / Paper / Purpur 等），基岩版不支持 RCON。相关配置项都在服务端根目录的 `server.properties` 中，修改后需要**重启服务端**才会生效。

### 开启 RCON

编辑 `server.properties`：

```properties
enable-rcon=true
rcon.port=25575
rcon.password=请设置一个复杂密码
```

- `rcon.password` 不能为空，否则 RCON 出于安全考虑不会启动。
- 可选：`broadcast-rcon-to-ops=false`，避免 RCON 命令的输出回显给在线 OP。
- 重启服务端，控制台日志出现 `RCON running on 0.0.0.0:25575`（或对应端口）即表示开启成功。

然后在 karin 的插件配置中，为对应服务器填写相同的值：

| 配置项     | 说明                                                                       |
| ---------- | -------------------------------------------------------------------------- |
| `alias`    | 服务器别名，在群聊中使用插件命令时用它指代服务器，含空格时需用尖括号包起来 |
| `host`     | 服务器地址（IP 或域名）                                                    |
| `port`     | 玩家连接端口，一般是 `25565`                                               |
| `rconPort` | 与 `rcon.port` 保持一致，一般是 `25575`                                    |
| `password` | 与 `rcon.password` 保持一致                                                |

> **安全提示**：RCON 是明文传输且拥有完整控制台权限，不要把 `rcon.port` 暴露到公网。建议在防火墙/安全组中只放行机器人所在机器的 IP，或放到内网 / 通过 SSH 隧道连接。使用 Docker 部署时还需额外映射 RCON 端口（例如 `-p 25575:25575`）；itzg 镜像请通过 `RCON_PORT` 环境变量设置，不要直接改容器内的 `rcon.port`。

### 开启白名单

同样编辑 `server.properties`：

```properties
white-list=true
enforce-whitelist=true
```

- `white-list=true`：只允许白名单中的玩家进入（OP 会自动获得白名单权限，无需添加）。
- `enforce-whitelist=true`：重载白名单时踢出不在名单内的在线玩家，建议开启。
- 白名单保存在服务端根目录的 `whitelist.json`，也可以手动执行 `/whitelist add <昵称>` / `/whitelist remove <昵称>` 管理。
- 本插件通过 RCON 执行 `whitelist add/remove/list`，申请通过后会自动写入该文件。手动修改 `whitelist.json` 后需执行 `/whitelist reload` 或重启服务端生效。

> 注意：原版属性名是 `white-list`（带连字符），不是 `enable-whitelist`；部分面板可能显示为「开启白名单」。

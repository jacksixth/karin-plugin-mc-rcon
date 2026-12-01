# Changelog

## [2.4.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v2.3.0...v2.4.0) (2026-12-01)


### Features

* 更新命令帮助信息和回复格式，支持 Markdown 格式化\n\n增强了对 QQBot 的支持，优化了命令的使用提示和反馈信息。 ([001b792](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/001b79276d06123d9302a77ba38f841dd8a48ce8))

## [2.3.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v2.2.0...v2.3.0) (2026-11-11)


### Features

* 新增白名单申请审批流程 ([cd08c01](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/cd08c012c87c8900dc202896253dcefd1683f5d9))

## [2.2.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v2.1.0...v2.2.0) (2026-11-10)


### Features

* #rcon 权限改为群主/群管理员或机器人主人 ([5e7049c](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/5e7049cf23e549c935bcf385cb353b15f89fc86c))

## [2.1.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v2.0.0...v2.1.0) (2026-11-10)


### Features

* #server list 的服务器图标改为显示在文字前 ([8f987a1](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/8f987a102cce2a3db4ec7ea515591e2a18931587))
* 命令前缀同时支持 # 和 / ([f05b102](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/f05b10236da9284949ee0081b40e99986ab95d2c))


### Bug Fixes

* 服务器图标改为显示在别名/地址行的下一行 ([224a12a](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/224a12ac491235f31b29983891d4dacbefb04d4a))

## [2.0.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.14.0...v2.0.0) (2026-11-10)


### ⚠ BREAKING CHANGES

* 白名单、封禁、QQ 绑定相关命令与配置字段已移除

### Features

* 移除黑白名单与绑定功能，qqbot 改为普通消息发送 ([709605e](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/709605efbc2f0213ba27e06466f8f520bc3b707e))

## [1.14.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.13.0...v1.14.0) (2026-01-05)


### Features

* 移除无用的定时任务和数据库功能 ([0967e95](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/0967e95dd051d85ef18cbcf5a52ef684b758d53d))


### Bug Fixes

* **utils:** 移除未使用的SQL模块导出 ([009101a](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/009101af53fb96575b61e35d17c20e73721ce776))

## [1.13.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.12.0...v1.13.0) (2026-01-04)


### Features

* 重试发布 ([1c959da](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/1c959dacfbf2d855c5f5cc68ff4695e0f98443a5))

## [1.12.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.11.2...v1.12.0) (2026-01-04)


### Features

* **config:** 添加入群欢迎文案配置项 ([d29ee27](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/d29ee271d9b8b6a0a8d7df52d026d427f3114122))

## [1.11.2](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.11.1...v1.11.2) (2026-01-04)


### Bug Fixes

* **deps:** 升级node和pnpm版本 ([822df7a](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/822df7aca7c613614be8daf61a90a46003ecea1d))
* **utils:** 启用SQL工具模块的默认导出 ([d16e6f2](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/d16e6f22e117e55c0c51d954dc0205915273ad0b))

## [1.11.1](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.11.0...v1.11.1) (2025-10-07)


### Bug Fixes

* **main:** 修复发送消息后未重置发送状态的问题 ([d97ac07](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/d97ac0761538be1d6ceb0de0a9172d3230c25e40))

## [1.11.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.10.2...v1.11.0) (2025-10-06)


### Features

* **main:** 更新服务器列表命令正则表达式 ([30405ca](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/30405cae443518cd53d2ff887a8763a02dff16ef))

## [1.10.2](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.10.1...v1.10.2) (2025-05-26)


### Bug Fixes

* **src:** 优化代码结构和功能 ([15a3898](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/15a3898d20eca43590057d8042fe1cb7c3a96fbe))

## [1.10.1](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.10.0...v1.10.1) (2025-05-26)


### Bug Fixes

* **utils:** 触发git action ([096d2ff](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/096d2ffaa53505df896af0048123a762949cc2ff))

## [1.10.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.9.1...v1.10.0) (2025-05-06)


### Features

* **server:** 增加服务器别名重复检查并支持数据库操作 ([15c2483](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/15c24833d84d030ebdfe867dca6e4422caf646ca))

## [1.9.1](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.9.0...v1.9.1) (2025-03-14)


### Bug Fixes

* **config:** web配置页添加账号列表和封禁QQ号组配置 ([d89a017](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/d89a017c58f1e4bce9102344e7c074f95e16cbdd))
* **mc-rcon:** 优化帮助命令输出格式 ([82476a0](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/82476a082c2f9fb6717869fe680de873e06f3618))
* **src:** 移除不必要的分割符组件 ([f2c4ee6](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/f2c4ee6762fdb5905f3b7983430a87e8c0244bb3))

## [1.9.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.8.0...v1.9.0) (2025-03-14)


### Features

* 完善 voidhelp 命令并更新 README ([acd2fa4](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/acd2fa4335051ce072cf1b1199d27d8451fefc85))

## [1.8.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.7.0...v1.8.0) (2025-03-14)


### Features

* **README:** 更新命令列表并添加新功能 ([7f85f9e](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/7f85f9e16740bf8606347fe3dd90d0330538c427))


### Bug Fixes

* **command:** 修改申请白名单命令的正则表达式 ([a74eeba](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/a74eebabcf86c9a3dd3a98e46c24e05cf6433fce))

## [1.7.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.6.0...v1.7.0) (2025-03-13)


### Features

* **config:** 封禁玩家功能-待实现 ([a753583](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/a7535831da740345d35cdec40a74c9a881444fee))


### Bug Fixes

* **main:** 优化服务器添加后的消息提示 ([4138ea3](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/4138ea34d8d077fcfa0bd73937e1bbdebb1f3606))
* **server:** 新增服务器白名单管理和 RCON 命令功能 ([e862a42](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/e862a4235f5400049cab76c8cb3cfdf7538b5844))

## [1.6.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.5.0...v1.6.0) (2025-03-13)


### Features

* **server:** 添加服务器列表和详情展示功能 ([a5b93f1](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/a5b93f13c25a867d262e16509497a39b8c75ee6c))

## [1.5.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.4.0...v1.5.0) (2025-03-13)


### Features

* **server:** 添加删除服务器功能并优化服务器添加流程 ([fddba92](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/fddba92a113a48771598b11768a919371510b25d))

## [1.4.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.3.0...v1.4.0) (2025-03-12)


### Features

* **config:** 新增服务器配置功能并优化相关逻辑 ([c5172d2](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/c5172d2c944ac4a3a20df6430b19118821fffe2d))

## [1.3.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.2.1...v1.3.0) (2025-03-12)


### Features

* **package:** 添加服务目录并更新配置 ([59d9295](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/59d9295ec2d2c33c99eccef73f63d96a0c584559))

## [1.2.1](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.2.0...v1.2.1) (2025-03-11)


### Bug Fixes

* **config:** 为服务器配置添加别名功能 ([01a8525](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/01a85254aefaa919ce10dd9f76705aa14afb6480))

## [1.2.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.1.0...v1.2.0) (2025-03-11)


### Features

* **config:** 添加服务器配置功能 ([808b7d1](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/808b7d1ea30648f1f85e3f4e9bf0a31a491e82c6))

## [1.1.0](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.0.1...v1.1.0) (2025-03-05)


### Features

* **utils:** 添加 RCON 连接功能并优化 MOTD 命令 ([60138ad](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/60138ad48aff72d2986ff83277c5a62cd0a6c93a))

## [1.0.1](https://github.com/jacksixth/karin-plugin-mc-rcon/compare/v1.0.0...v1.0.1) (2025-03-05)


### Bug Fixes

* **README:** 更新安装指南并修正项目名称 ([e6365ff](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/e6365ff52bafb369e5e77385bdcc24c15b246c76))

## 1.0.0 (2025-03-05)


### Features

* 开始开发karinmc-rcon插件 ([13bc685](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/13bc68501fb6d15a38aaee7aea9321b941b88112))


### Bug Fixes

* **README:** 更新项目 README 文档 ([4461910](https://github.com/jacksixth/karin-plugin-mc-rcon/commit/4461910134fae5fa7ec57156dd75cfcfc5701f70))

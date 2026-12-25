# loon-rules

Loon 规则与插件。每个文件一个插件，在 Loon 里用 raw 链接装远程插件，文件改了之后在 Loon 插件页刷新即可更新。

## 插件

| 文件 | 插件名 | 内容 |
| --- | --- | --- |
| [meta.plugin](meta.plugin) | Meta | Meta 全家桶域名分流：Facebook、Instagram、WhatsApp、Messenger、Threads、Oculus 等，559 条规则，走 `智能体` 策略组。2026-12-24 由本地规则迁移而来。 |
| [google-ads.plugin](google-ads.plugin) | Google Ads | 谷歌联盟广告拦截（category-ads 列表），856 条规则，命中即 REJECT。2026-12-25 由本地规则迁移而来。 |

## 安装

在 Loon 里添加远程插件，粘贴以下链接：

- Meta：`https://raw.githubusercontent.com/suzizisu/loon-rules/main/meta.plugin`
- Google Ads：`https://raw.githubusercontent.com/suzizisu/loon-rules/main/google-ads.plugin`

## 注意

- Meta 插件的规则指向 `智能体` 策略组，Loon 配置里需要有这个组，否则规则不生效。
- 两个插件都是静态快照：Meta、category-ads 上游新增的域名不会自动进来，想更新时重新生成一次。

# loon-rules

Loon 规则与插件。分两个文件夹：

- `分流/`：规则订阅（`.list` 文件），在 Loon 里按远程规则订阅，策略在订阅时指定。
- `插件/`：Loon 插件（`.plugin` 文件），在 Loon 里按远程插件安装。

## 分流

| 文件 | 订阅名 | 内容 | 策略 |
| --- | --- | --- | --- |
| [分流/meta.list](分流/meta.list) | Meta | Meta 全家桶域名分流：Facebook、Instagram、WhatsApp、Messenger、Threads、Oculus 等，559 条规则。2026-12-24 由本地规则整理而来。 | 智能体 |
| [分流/google-ads.list](分流/google-ads.list) | Google Ads | 谷歌联盟广告拦截（category-ads 列表），856 条规则。2026-12-25 由本地规则整理而来。 | REJECT |

订阅链接（Loon 里添加远程规则时粘贴）：

- Meta：`https://raw.githubusercontent.com/suzizisu/loon-rules/main/%E5%88%86%E6%B5%81/meta.list`
- Google Ads：`https://cdn.jsdelivr.net/gh/suzizisu/loon-rules@main/%E5%88%86%E6%B5%81/google-ads.list`

（Google Ads 这个订阅装的时候 raw.githubusercontent.com 那边一直返回 503，改走 jsDelivr 镜像才装上。Meta 那个用 raw 链接是好的。如果以后刷新 Google Ads 拿到的还是旧内容，可能是 jsDelivr 缓存没更新，等一等或重新订阅。）

## 插件

| 文件 | 插件名 | 内容 |
| --- | --- | --- |
| [插件/meta.plugin](插件/meta.plugin) | Meta | 和 `分流/meta.list` 同一份规则的插件版，已不再装进 Loon（改由订阅承载），留作备用。 |
| [插件/google-ads.plugin](插件/google-ads.plugin) | Google Ads | 和 `分流/google-ads.list` 同一份规则的插件版，已不再装进 Loon（改由订阅承载），留作备用。 |

以后真正的插件（比如游戏去广告）也放这个文件夹。

## 注意

- Meta 订阅的规则指向 `智能体` 策略组，Loon 配置里需要有这个组，否则规则不生效。
- 两个订阅都是静态快照：Meta、category-ads 上游新增的域名不会自动进来，想更新时重新生成一次。

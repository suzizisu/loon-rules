# loon-rules

Loon 规则与插件。分两个文件夹：

- `rule/`：规则订阅（`.list` 文件），在 Loon 里按远程规则订阅，策略在订阅时指定。
- `plugin/`：Loon 插件（`.plugin` 文件），在 Loon 里按远程插件安装。

## rule

| 文件 | 订阅名 | 内容 | 策略 |
| --- | --- | --- | --- |
| [rule/meta.list](rule/meta.list) | Meta | Meta 全家桶域名分流：Facebook、Instagram、WhatsApp、Messenger、Threads、Oculus 等，559 条规则。2026-12-24 由本地规则整理而来。 | 智能体 |
| [rule/google-ads.list](rule/google-ads.list) | Google Ads | 谷歌联盟广告拦截（category-ads 列表），856 条规则。2026-12-25 由本地规则整理而来。 | REJECT |

订阅链接（Loon 里添加远程规则时粘贴）：

- Meta：`https://raw.githubusercontent.com/suzizisu/loon-rules/main/rule/meta.list`
- Google Ads：`https://raw.githubusercontent.com/suzizisu/loon-rules/main/rule/google-ads.list`

（Google Ads 这个订阅最开始用 raw 链接装的时候一直返回 503，改走 jsDelivr 镜像才装上；后来文件夹改名成 rule 之后再用 raw 链接订阅，一次就成功了，原因不明。如果以后刷新 Google Ads 出问题，可以试试 jsDelivr 镜像：`https://cdn.jsdelivr.net/gh/suzizisu/loon-rules@main/rule/google-ads.list`。）

## plugin

| 文件 | 插件名 | 内容 |
| --- | --- | --- |
| [plugin/meta.plugin](plugin/meta.plugin) | Meta | 和 `rule/meta.list` 同一份规则的插件版，已不再装进 Loon（改由订阅承载），留作备用。 |
| [plugin/google-ads.plugin](plugin/google-ads.plugin) | Google Ads | 和 `rule/google-ads.list` 同一份规则的插件版，已不再装进 Loon（改由订阅承载），留作备用。 |
| [plugin/talking-tom-gold-run.plugin](plugin/talking-tom-gold-run.plugin) | Talking Tom Gold Run 去广告 | 汤姆猫跑酷去广告：MITM + 脚本改写，把 Outfit7 广告竞价接口（拍卖 hb-af、DSP 出价 bidder.dsp）的返回改成空结果，游戏内不再展示广告。脚本在 [plugin/talking-tom-gold-run.js](plugin/talking-tom-gold-run.js)。2026-12-25 抓包确认的广告接口。 |

以后真正的插件（比如游戏去广告）也放这个文件夹。

## 注意

- Meta 订阅的规则指向 `智能体` 策略组，Loon 配置里需要有这个组，否则规则不生效。
- 两个订阅都是静态快照：Meta、category-ads 上游新增的域名不会自动进来，想更新时重新生成一次。

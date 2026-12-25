// Talking Tom Gold Run 去广告
// Outfit7 的广告走自家竞价接口：hb-af（OpenRTB 拍卖）和 bidder.dsp（自家 DSP 出价，
// 主要是给自家其他游戏打的互推广告牌）。两个接口都返回 OpenRTB JSON，seatbid 为空
// 即表示没有可用广告，游戏内就不会再展示广告。
// 只改这两个广告接口的返回，不碰游戏自己的数据接口（apps.outfit7.com 等）。
let body = $response.body;
try {
  const obj = JSON.parse(body);
  if (obj && Array.isArray(obj.seatbid)) {
    obj.seatbid = [];
  }
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  $done({});
}

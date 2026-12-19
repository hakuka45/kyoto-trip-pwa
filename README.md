# 京都五日 · 家庭伴游 PWA（最小示例）

线上地址（GitHub Pages，HTTPS，可直接装到手机主屏）：
**https://hakuka45.github.io/kyoto-trip-pwa/**

从 Google AI Studio 演示里那个「家庭日本伴游」提示词做的本地最小版本：
纯静态、零依赖、可离线、可添加到手机主屏幕。

## 手机试装

- Android（Chrome / Edge）：打开上面的地址 → 右上角菜单 → 「安装应用」或「添加到主屏幕」。
- iPhone（Safari）：打开地址 → 分享按钮 → 「添加到主屏幕」。
- 如果手机打不开 `github.io`，多半是网络问题，换网络或开代理再试。

## 更新线上版本

```bash
cd projects/japan-trip-pwa
git add -A && git commit -m "update" && git push
```

推送后 GitHub Pages 约 1 分钟自动重新发布；改了外壳文件记得把 `sw.js` 里的 `VERSION` 加一。

## 三个页面

| Tab | 做什么 | 数据 / 能力 |
|---|---|---|
| 行程 | 12/22–12/26 京都五天顺路行程：錦市場、清水寺、伏見稲荷、嵐山小火车、返程 | `data.js` 里的 `TRIP.days` |
| 导览卡 | 每天一张视觉导览卡（渐变 + 地标 + 一句提醒） | `TRIP.cards` |
| 拍菜单 | 调用手机相机拍菜单 → 中文菜名 + 日元→人民币换算 + 高亮禁用食材（海鲜 / 花生） | 目前是演示数据 `TRIP.menu`；汇率来自 open.er-api.com，离线用兜底 0.047 |

## 本地运行

```bash
cd projects/japan-trip-pwa
python -m http.server 5180
```

- 电脑上看：`http://localhost:5180`
- 手机上看（同一 Wi-Fi）：`http://<电脑局域网 IP>:5180`
  （注意：Service Worker / 安装到主屏幕需要 HTTPS 或 localhost，局域网 http 只能预览，不能离线安装。）
- 想正式装到手机：丢到任意静态托管（GitHub Pages / Cloudflare Pages / Vercel）拿 HTTPS 地址，
  手机浏览器打开后「添加到主屏幕」。

## 接真实的 AI 识菜单

1. 起一个自己的服务端接口（任何语言都行），接收 `{ "image": "data:image/jpeg;base64,..." }`。
2. 服务端调用视觉模型（Gemini / GPT / 通义 / 豆包皆可），返回：

```json
{
  "dishes": [
    { "jp": "エビ天ぷら定食", "cn": "炸虾天妇罗套餐", "price": 1880, "allergens": ["海鲜"] }
  ]
}
```

3. 修改 `app.js` 顶部：

```js
var AI_ENDPOINT = 'https://你的服务端/api/menu';
```

**API Key 只能放在服务端**，不要写进这个前端项目。

## 文件

```
index.html            页面骨架 + 底部三个 Tab
styles.css            样式（手机优先）
app.js                渲染、Tab 切换、汇率、菜单识别流程
data.js               行程 / 导览卡 / 示例菜单（改内容只动这里）
manifest.webmanifest  PWA 清单
sw.js                 Service Worker，缓存外壳供离线使用
icons/                图标（svg + 192/512 png）
```

## 已知限制

- 菜单识别是演示模式，不会真的读图。
- 没有后端，行程和禁用食材是写死的静态数据。
- 汇率接口在部分网络环境下可能取不到，会回退到离线参考值。

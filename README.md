<p align="center"><a href="https://rock-ttml.github.io/ttml-editor/"><img src="https://raw.githubusercontent.com/rock-ttml/ttml-editor/main/assets/logo-rounded.svg?v=2" width="88" alt="TTML Editor"></a></p>

<h1 align="center">TTML GitHub Login</h1>

<p align="center">
  <a href="https://rock-ttml.github.io/ttml-editor/"><img src="assets/nav-tool.svg" alt="工具站" height="30"></a>
  <a href="https://github.com/rock-ttml/ttml-lyrics"><img src="assets/nav-lyrics.svg" alt="歌词库" height="30"></a>
  <a href="https://github.com/rock-ttml/ttml-lexicon"><img src="assets/nav-lexicon.svg" alt="AI 词库" height="30"></a>
  <a href="https://modelscope.cn/studios/rockdev2003/ttml-editor"><img src="assets/nav-mirror.svg" alt="大陆镜像" height="30"></a>
  <a href="https://ttml-editor-e07.pages.dev"><img src="assets/nav-cloudflare.svg" alt="Cloudflare 海外入口" title="Cloudflare 海外入口，大陆直连不保证" height="30"></a>
  <a href="https://github.com/rock-ttml"><img src="assets/nav-org.svg" alt="组织主页" height="30"></a>
</p>

> `// TTML 修改的 GitHub 设备码登录转发代理，只转发指定端点，不存储任何数据。`

这是 [TTML 修改](https://rock-ttml.github.io/ttml-editor/) 一键贡献歌词时用的 GitHub 登录转发代理。浏览器直连 GitHub 设备码接口会碰到 CORS，所以中间加了这一层转发：前端请求先到这里，再由这里转发给 GitHub。

```console
$ proxy.forward("device/code", "oauth/access_token", "mimo-balance")
// 只转发指定端点，其余请求一律不处理
```

## 转发范围

| 端点 | 用途 |
| --- | --- |
| `device/code` | 申请设备码，前端拿去引导用户在 GitHub 授权 |
| `oauth/access_token` | 用户授权后，凭设备码换取访问令牌 |
| `mimo-balance` | 查询 MiMo 余额（白名单转发，Key 不落盘） |

## 数据说明

- **不存储任何数据**：只做转发，不保存请求与响应内容。

## 部署

**Cloudflare Worker 优先，Netlify 兜底**（2026-12-30 切换）：前端 `GH_LOGIN_PROXY` 先试 Worker，失败再试 Netlify，任一可用即可登录。

主代理部署在 [Cloudflare Workers](https://workers.dev/) 免费档（每天 10 万次请求）：

```console
$ ls worker
DEPLOY.md  src  test  wrangler.toml
$ cat worker/wrangler.toml
name = "ttml-github-login"
main = "src/index.js"
compatibility_date = "2026-12-30"
workers_dev = true
# 线上地址 https://ttml-github-login.wzry-qq-vip.workers.dev
# 端点 /device-code /access-token /mimo-balance，CORS 白名单含 github.io / EdgeOne / 两 pages.dev / 两魔搭 ms.show
```

兜底保留 [Netlify](https://www.netlify.com/) Functions，入口与函数不删不改：

```console
$ ls netlify/functions
access-token.mjs  device-code.mjs  mimo-balance.mjs
$ cat netlify.toml
[build]
  publish = "."
  functions = "netlify/functions"
```

MiMo 余额查询前端目前仍走 Netlify；Worker 已备 `/mimo-balance` 端点，待前端切换。

## 相关链接

- TTML 修改（在线工具）：<https://rock-ttml.github.io/ttml-editor/>
- TTML 修改（仓库）：<https://github.com/rock-ttml/ttml-editor>
- 歌词仓库：<https://github.com/rock-ttml/ttml-lyrics>
- AI 学习词库：<https://github.com/rock-ttml/ttml-lexicon> · [词库网页](https://rock-ttml.github.io/ttml-lexicon/)
- Cloudflare 入口（海外入口，大陆直连不保证）：<https://ttml-editor-e07.pages.dev> · [词库 Cloudflare 入口](https://ttml-lexicon.pages.dev)，两域名已加入登录代理 CORS 白名单
- 大陆镜像（魔搭）：<https://modelscope.cn/studios/rockdev2003/ttml-editor> · [词库镜像](https://modelscope.cn/studios/rockdev2003/ttml-lexicon)
- 组织主页：<https://github.com/rock-ttml>

```console
$ echo "// 登录只是为了贡献歌词，代理本身不保存任何东西"
```

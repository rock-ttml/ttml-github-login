![ttml-github-login](assets/banner.svg)

# ttml-github-login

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

部署在 [Netlify](https://www.netlify.com/) 上，使用 Netlify Functions：

```console
$ ls netlify/functions
access-token.mjs  device-code.mjs  mimo-balance.mjs
$ cat netlify.toml
[build]
  publish = "."
  functions = "netlify/functions"
```

## 相关链接

- TTML 修改（在线工具）：<https://rock-ttml.github.io/ttml-editor/>
- TTML 修改（仓库）：<https://github.com/rock-ttml/ttml-editor>
- 歌词仓库：<https://github.com/rock-ttml/ttml-lyrics>
- AI 学习词库：<https://github.com/rock-ttml/ttml-lexicon>
- 组织主页：<https://github.com/rock-ttml>

```console
$ echo "// 登录只是为了贡献歌词，代理本身不保存任何东西"
```

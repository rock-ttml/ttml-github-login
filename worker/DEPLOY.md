# Cloudflare Workers 部署（2026-12-30 已上线）

目的：Netlify 本周期额度已用 50%，登录代理迁 Cloudflare Workers 免费档
（10 万次/天），Netlify 留兜底。

## 现状

- Worker 已部署：https://ttml-github-login.wzry-qq-vip.workers.dev
  端点 `/device-code`、`/access-token`、`/mimo-balance`，
  CORS 白名单含 github.io / EdgeOne / 两 pages.dev / 两魔搭 ms.show。
  OPTIONS 预检实测 200，转发 GitHub 通。
- 前端已切：工具 `GH_LOGIN_PROXY` 两数组 Cloudflare 在前、Netlify 兜底
  （ttml-editor 提交 867f2bc，GitHub Pages 与 Cloudflare Pages 均核到线上）。
- Netlify 入口与函数不删、不改，继续兜底。
- `test/local-test.mjs`：本地 mock 实测 13 项全过。

## 待办

- MiMo 余额前端目前单 URL 指 Netlify；Worker 已备 `/mimo-balance`，
  切换需改前端调用处加兜底，另行确认。
- 魔搭 / EdgeOne 镜像未同步前端 Worker 优先补丁。
- 小米 14 实机登录未验。

## 重新部署

```console
$ cd worker
$ npx wrangler deploy
# name=ttml-github-login，见 wrangler.toml
```

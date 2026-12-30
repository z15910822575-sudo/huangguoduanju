# 黄果短剧独立 API（本地启动与占位播放）

本服务与 stzb-mock 游戏 TCP 协议隔离，HTTP 上游仅监听 127.0.0.1:48765，由 Caddy 在 https://38.76.211.134 反向代理。实现使用 Node.js 内置 HTTP 模块，不新增运行时依赖。

## 已实现

| 请求 | 用途 | 响应 |
| --- | --- | --- |
| GET /healthz | 服务健康检查 | 服务状态 |
| GET /ping/domain | 启动时域名配置 | 200 成功，hash:false，空配置列表 |
| GET /ping/domain/refresh | 刷新域名配置 | 同上 |
| GET /api/app/ping/check | 应用连通性检查 | 200 成功，hash:true，AES-256-CBC 加密 `{"response":"pong"}` |
| POST /api/app/mine/login | 设备登录 | 200 成功，hash:true，返回本地测试用户资料（uid=1000001） |
| GET /api/app/ping/domain | 应用域名与远程配置 | 200 成功，hash:true，保留官方 IMAGE/VID CDN 源（zzxcvb.kuqawj.cn、mkkhsja.kuqawj.cn、j7u7g.com、sgdhsja.kuqawj.cn），其余为本地安全空配置 |
| GET /api/app/ping/domain/refresh | 刷新应用配置 | 同上 |
| GET /api/app/modules/list/v2 | 首页/频道模块 | 200 成功，hash:true，空模块列表 |
| GET /api/app/vid/user/count | 用户观看计数 | 200 成功，hash:true，本地占位数据 |
| GET /api/app/video_gold_coin/list | 金币视频列表 | 200 成功，hash:true，空列表 |
| GET /api/app/mine/info | 个人资料 | 200，hash:true，返回本地用户资料（与登录用户一致） |
| GET /api/app/mine/wallet | 我的钱包 | 200，hash:true，返回本地钱包信息 |
| GET /api/app/mine/currencys | 充值套餐 | 200，hash:true，返回空充值套餐列表 |
| GET /api/app/mine/collect/infoList、/like、/publish | 收藏/点赞/发布列表 | 200，hash:true，返回空列表与 hasNext=false |
| GET /api/app/mine/follow、/zhangdan、/iIncomes、/buyVid、/portrait | 关注/账单/收益/已购/头像 | 200，hash:true，返回本地空列表或账单结构 |
| GET /api/app/vip/product | 会员套餐 | 200，hash:true，返回空会员套餐结构 |
| POST /api/app/mine/feedback、/inviteBind、/collect、/like 等 | 个人中心操作 | 200，hash:true，返回成功空对象 |
| GET /api/app/mine/announce/list | 公告列表 | 200 成功，hash:true，空列表 |
| GET /api/app/content/update-markers | 内容更新标记 | 200 成功，hash:true，空模块标记 |
| GET /api/app/ping/checkMessageTip | 消息提示检查 | 200 成功，hash:true，newsTip=false |
| GET /api/app/vid/home/new/list | 首页最新视频列表 | 200 成功，hash:true，实时转发官方分页列表并改写播放地址为本地代理 |
| GET /api/app/vid/info | 视频详情 | 200 成功，hash:true，按 videoID 实时获取官方详情并改写播放地址 |
| GET /api/app/vid/h5/m3u8/v/:id | 视频 HLS 播放列表 | 200，按视频实时获取官方完整播放地址，返回指向官方 CDN 分片的 AES-128 播放列表（补全零 IV） |
| GET /api/app/vid/key/sec、/api/app/vid/key/m3u8sec | HLS 解密密钥 | 200，按播放列表类型实时获取 16 字节密钥 |
| GET /api/app/vid/m3u8sec | HLS 解密密钥 | 200，返回 16 字节 AES-128 密钥 |
| GET /media/hls/real0.ts~real2.ts | 本地兜底预览资源 | 200，保留作为播放列表兜底预览 |

其他路径返回 404，未识别方法返回 405。不记录请求头、查询串或请求体。

## 未实现

真实短剧内容、正式视频详情/播放授权、支付、用户数据、评论收藏分享、搜索、短剧、社区、我的等接口尚未实现。当前首页展示 3 条本地视频（封面字段留空，不再提供占位封面），首页列表和详情接口实时从官方获取最新内容（分页覆盖所有视频），点击后由本地 API 下发重写后的官方 CDN 播放列表和对应密钥，App 播放器直接从官方 CDN 拉取分片并本地 AES-128 解密播放完整视频。服务器不保存视频分片，仅保存官方登录令牌 official_token.txt（服务端配置，不提交 Git）、播放列表和密钥文件。CDN sourceList 保持官方 VID/IMAGE 源不变，本地视频使用指向 https://38.76.211.134 的绝对地址，不修改 CDN 配置。客户端的解码逻辑支持 hash:false 时直接读取 data，hash:true 时先用 encryptKey 与响应中的 12 字节 nonce 派生 AES key/iv 做 AES-256-CBC/PKCS7 解密。登录响应结构按官方设备登录样本（129 个字段）构造，标识与令牌为本地生成，IM 外部配置已关闭。

## 测试与运行

运行 node --test server.test.js。systemd 单元使用临时用户并仅绑定回环地址。TLS 由现有 Caddy 承载，IP 证书通过 ACME shortlived profile 自动申请和续期。Let’s Encrypt 的 IP 证书仅采用约 160 小时的短期 profile，Caddy 配置已单独显式指定该 profile。

接口及代理依据 [Node.js HTTP 文档](https://nodejs.org/api/http.html)、[Caddy reverse_proxy 文档](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)、[Caddy TLS 文档](https://caddyserver.com/docs/caddyfile/directives/tls) 和 [Let’s Encrypt IP 证书说明](https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability)。

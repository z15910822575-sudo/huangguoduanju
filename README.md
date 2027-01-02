# 黄果短剧独立 API

本服务与 stzb-mock 游戏 TCP 协议隔离，HTTP 上游仅监听 `127.0.0.1:48765`，由 Caddy 在 `https://38.76.211.134` 反向代理。实现使用 Node.js 内置 HTTP 模块，不新增运行时依赖。

## 最近更新

### 2027-01-03：后台管理系统全功能对接与三种支付通道预留

- 后台接口扩展：`/api/admin/content` 保持原 `localVideos/uploads` 字段兼容，并新增返回 `modules/stats/products/tasks/paymentChannels/capabilities`；新增 `GET /api/admin/payment-channels`（三通道配置、订单统计、模式说明与回调说明）、`GET /api/admin/modules`（模块配置+功能统计+商品+任务）；新增 `POST /api/admin/module/save` 保存模块开关/标题、`POST /api/admin/order/settle` 后台手动确认订单支付并写审计日志。
- 三种支付通道：预留 `alipay`（支付宝）、`wechat`（微信支付）、`usdt` 三个支付通道，默认均为 `mock` 模式、开启状态，不影响现有支付流程；`POST /api/admin/payment-channel/save` 可保存启用状态、运行模式（`mock` / `external` / `disabled`）、显示名称、外部收银台 `checkoutUrl` 模板、各通道参数与 `callbackSecret` 密钥。
- 下单与回调：`createPendingOrder` 记录 `payChannel/payChannelName/payChannelMode`；`/api/app/mine/recharge`、`/api/app/mine/topay`、`/api/app/product/buy` 支持从 body 的 `payChannel/channel/payMethod/payWay/payment/payType` 选择通道（自动跳过停用通道并回退首个可用通道）。`orderPayUrl` 在 `mock` 模式返回本地 `/pay/mock/<orderId>?t=...&channel=<key>`，在 `external` 模式替换 `checkoutUrl` 模板中的 `{orderId}/{orderNo}/{money}/{amount}/{uid}` 后跳转；`disabled` 不生成支付地址。`/api/pay/callback/:channel` 优先使用通道配置的 `callbackSecret`，未配置时回退 `HG_PAY_CALLBACK_SECRET`，channel 归一化为 `alipay/wechat/usdt`。
- 后台页面：`admin.html` 新增「支付通道」页签（三通道配置表单、统计、保存），「内容与系统」改为「功能与内容」页签（模块开关/标题、会员套餐、充值套餐、系统能力状态、每日/新手任务、签到奖励、本地测试视频与上传统计）；订单管理新增支付通道列与待支付订单「确认支付」按钮（调用 `/api/admin/order/settle`）。
- 保持不变：广告模块保持关闭；会员/短剧卡/试看/混合 CDN 播放与鉴权逻辑未改动；官方凭据仍只来自 systemd 环境变量或私有配置，不写入代码和 Git。
- 验证：`node --check server.js` 与 `admin.html` 内联脚本语法检查通过；线上 `hg-drama-api` 重启后 `active`，管理员登录及 `/api/admin/overview`、`/api/admin/payment-channels`、`/api/admin/modules`、`/api/admin/content`、`/api/admin/orders` 均返回 200（14 个模块、6 个会员套餐、4 个充值套餐、每日任务 6、新手任务 4）；保存支付宝/模块配置成功；USDT 切到 `external` 测试 `topay` 返回自定义模板 URL，随后恢复三通道默认 `mock`；回调非法签名返回 401、合法签名但订单不存在返回 400，后台结算不存在订单返回 404。

### 2027-01-02：金币解锁与余额明细展示修复（`/api/app/mine/zhangdan` 对齐官方字段）

- 排查结论：金币解锁本身已正常扣费。线上 `uid=2000017` 连续解锁短剧第 2～9 集均记录 `[drama-buy] ... ok full existing=false`，每集扣 28 金币并写入 `drama_watch` 流水（`coins=-28`）；余额从充值后的 1154 降至 986，`consumption=224`，`dramaUnlocks` 与 `transactions` 均已落盘。此前用户看到「余额明细都是 0 / 没花金币」是账单接口返回结构未对齐官方字段导致客户端无法正确展示。
- 修复内容：
  - `buildBillEntry` 补齐官方账单字段：`uid`、`purchaseOrder`、`amount`、`actualAmount`、`realAmount`、`integral`、`actualIntegral`、`realIntegral`、`tranType`、`tranTypeInt`、`fruitCoinBalance`、`createdAt` 等；`createdAt` 统一输出 `+08:00` 北京时间；解锁流水的 `amount/actualAmount/realAmount` 均为金币变动（如 `-28`），不再缺字段被客户端当 0。
  - 修正金额口径：`amount` 统一使用金币变动，不再把充值金额（分）当作金币变动值；`fruitCoinBalance` 按当前余额逐条回推每一笔交易后的余额。
  - 修正账单汇总：`income` / `expenditure` 改为按金币流水汇总，`expenditure` 保留负号（与官方返回一致）；保留兼容字段 `incomeCoins` / `expenditureCoins`。
  - 未改动金币解锁扣费逻辑和会员规则：普通账号按每集 28 金币扣费，至尊卡/VIP 仍按原会员权益免金币解锁。
- 验证：`node --check server.js` 通过；线上接口实测 `uid=2000017` 钱包 `amount=986`、`consumption=224`，`/api/app/mine/zhangdan` 返回 `income:"1210.00"`、`expenditure:"-224.00"`，最新 `drama_watch` 记录 `amount=-28`、`actualAmount=-28`、`realAmount="-28"`、`fruitCoinBalance=986`，列表按时间倒序展示每集解锁扣费。

### 2027-01-02：官方账号 token 自动续期

- 新增官方账号自动续期：从 systemd 私有环境变量读取官方刷新凭据（`HG_OFFICIAL_ACCOUNT_UID`、`HG_OFFICIAL_DEV_ID`、`HG_OFFICIAL_DEV_TYPE`、`HG_OFFICIAL_DEV_TOKEN`、`HG_OFFICIAL_SYS_TYPE`、`HG_OFFICIAL_VER`、`HG_OFFICIAL_BUILD_ID`、`HG_OFFICIAL_DEVICE_MODEL`、`HG_OFFICIAL_SID`），凭据不写入代码、不进入 Git。
- 生效范围：官方 API JSON（GET/POST）、`/api/app/video/play`、播放列表（m3u8）、密钥获取接口在遇到登录失效（HTTP 401/403、wrapper code 401/5009、登录凭证失效/过期提示、token 缺失）时自动调用官方 `POST /api/app/mine/login` 重新登录，保存新 token 并重试原请求一次；更换 PLAYER 侧 token 无需重启服务。
- 刷新保护：同一时间只允许一个刷新任务（single-flight），失败后 30 秒冷却；新 token 备份旧值到状态目录 `official_token.bak` 后写入 `0600` 权限文件；默认 token 文件年龄超过 12 小时会在健康检查时主动刷新（`HG_OFFICIAL_REFRESH_MAX_AGE_MS` 可调，最小 60 秒，默认 43200000）。刷新后的 token 写入 systemd `StateDirectory`（`official_token.txt`），读取时优先使用状态目录并兼容回退旧 `official_token.txt`，适配 `ProtectSystem=strict` 只读 `/www` 的线上沙箱。
- 健康检查：`GET /healthz` 新增 `officialTokenRefresh` 字段（`configured`、`lastAttemptAt`、`lastSuccessAt`、`lastError`、`lastReason`），便于确认续期配置与最近一次结果。
- 安全与兼容：原有 `HG_APP_TOKEN_SECRET` App 鉴权、会员/短剧卡/单剧解锁判定、播放票据 `uid/vid/mode/ticket` 校验、混合 CDN 模式及试看策略均未改动；刷新凭据只从 `/etc/hg-drama-api/official-account.env`（`600 root:root`）加载。
- 验证：`node --check server.js` 通过；隔离候选实例验证启动时无效 token 自动刷新（`lastReason:"api-json"`）、运行时破坏 token 后 `/api/app/video/play` 自动刷新并返回 200、新 token 文件 `600` 且可继续取 m3u8/密钥/分片；线上部署后 `/healthz` 返回 `officialToken:"ok"`、`officialTokenRefresh.configured:true`、`lastReason:"api-json"`；线上回环测试 `uid=2000017` 非会员试看 `/video/play` 200 且 `policy.source=v/6ad72615da3b840efcdd9aa2.m3u8`，m3u8 `200 mode=preview`，密钥 16 字节，分片 267904 字节；`uid=1000001` m3u8 `200 mode=full`，密钥与分片正常。

### 2027-01-02：非会员短剧试看加载失败修复（`/api/app/video/play` 本地化播放源）

- 问题原因：非会员打开收费短剧试看时，`media_content/info` 已返回本地 `previewVideoUrl`，但客户端随后调用 `POST /api/app/video/play` 并直接使用响应里的 `policy.source`（官方相对路径 `JHA-4002/tk1/...m3u8`），拼出 `/api/app/vid/m3u8/JHA-4002/...` 并请求无票据的 `/api/app/vid/sec`，被密钥接口的 `uid/vid/mode/ticket` 校验返回 403，表现为「试看加载失败，请点击重试」。
- 修复：新增 `rewriteDramaVideoPlayWrapper`，仅对 `videoType=drama` 且带合法 `subId/contentId` 的 `/api/app/video/play` 成功响应解密官方 data，将 `policy.source` 改写为本地播放路径 `v/<subId>.m3u8`，再用本地加密响应返回。客户端随后请求 `/api/app/vid/m3u8/v/<subId>.m3u8`，由本地播放路由按登录 token 识别 uid，并依据本地会员/短剧卡/解锁权益决定 `preview` 或 `full` 模式，生成带票据的密钥与分片地址，不再访问无票据官方路径和 `/api/app/vid/sec`。
- 保持不变：`media_content/info` 的本地 URL 改写、密钥接口票据校验、`mode=full` 混合 CDN 直连及 `mode=preview` 本地代理分片逻辑均未改动；非 drama 或其他非 200 响应原样透传。
- 验证：`node --check server.js` 通过；隔离实例和线上回环测试：非会员 `uid=2000017` 的 `/video/play` 返回 `policy.source=v/6ad72615da3b840efcdd9aa2.m3u8`，m3u8 返回 `200 mode=preview`（8 个预览分片、密钥 URI 带本地票据），密钥返回 200/16 字节，首分片返回 200/267904 字节；主账号 `uid=1000001` 返回 `mode=full`，m3u8/密钥/首分片均正常。手机实测日志显示客户端已请求本地 `/api/app/vid/m3u8/v/6ad72615da3b840efcdd9aa2.m3u8` 并成功播放，原 403 不再出现。

### 2026-12-31：功能闭环与接口一致性修复

- 作品删除路由去重：移除 `mine/publish/delete` 前一个简化处理器，统一走带存在性、归属校验和评论级联删除的实现；删除不存在/他人作品返回失败，不再误报成功。
- 手机号绑定：校验中国大陆手机号格式（兼容 `+86` 前缀），非法参数或异常请求返回失败，不再把坏请求当绑定成功；短信验证码仍为后续外部接入项。
- 邀请任务归属：邀请码绑定成功后，“每日邀请用户”任务完成状态记入邀请人 `inviterUid`，不再错误记入被邀请人。
- 收益统计：`mine/iIncomes` 排除充值/提现流水；`mine/zhangdan` 的 `income` 不再把充值金额计入收益。
- 模拟支付密钥：`PAY_MOCK_SECRET` 移除硬编码兜底，改为读取 `HG_PAY_MOCK_SECRET`，未配置时进程内随机生成并告警；生产配置持久随机值（注意：真实支付 SDK 仍未接入）。
- 公共接口限流：`/api/app/ping/*` 与设备登录等公共 App 接口按来源 IP 增加 600 次/分钟限流，超限返回 429。
- 验证：隔离测试通过作品跨账号删除拒绝/本人删除/重复删除失败、手机号非法/坏 JSON 拒绝与合法绑定、邀请任务记入邀请人、充值结算后收益统计排除充值、公共接口第 601 次请求返回 429；`node --check server.js` 通过。

### 2026-12-31：App 登录 token 签名密钥环境变量化与过期强校验

- 移除 `APP_TOKEN_SECRETS = ['hg-drama-local-token','hg-drama-local-web']` 硬编码签名密钥；App 登录 token 与 webToken 统一使用环境变量 `HG_APP_TOKEN_SECRET` 签发和校验。未配置该环境变量时进程启动随机生成临时密钥并打印安全告警（重启后旧 token 失效），生产需在 systemd drop-in 配置持久随机值。
- `verifyAppToken` 强制要求 token 携带有效 `exp` 且未过期，缺少 `exp` 或已过期一律返回未登录 401。
- 升级效果：旧版固定密钥签发的 token 及无 `exp` 旧 token 全部失效，客户端需重新通过设备登录获取新 token；已登录会话在服务重启后需重新登录。
- 验证：隔离实例通过 7 项 token 测试（登录签发、新 token 访问、webToken 访问、旧固定密钥 token 401、无 exp token 401、过期 token 401、签名有效 token 鉴权）；`node --check server.js` 通过。

### 2026-12-31：中低风险与运维项加固

- 移除源码硬编码密钥与默认凭据：`HG_TICKET_SECRET` 未配置时启动随机生成并告警（生产需在 systemd 配置持久值，避免重启后已签发播放票据/链接失效）；管理员密码只读取 `HG_ADMIN_PASSWORD`，不再有 `HgAdmin@2026` 代码兜底；`ensureRedeemCodes` 不再写入 `HGDRAMA2026/HGVIP2026/HGDRAMA1/HGINTEGRAL2026` 默认兑换码。
- 状态持久化：`saveAppState` 改为 100ms 防抖的异步串行写入，临时文件 `0600` 原子 rename，失败打印 `[state-save]` 日志并 2 秒重试；加载时自动收紧 `state.json` 为 `0600`；进程收到 `SIGTERM/SIGINT` 退出前同步刷盘。`readOfficialToken` 按文件 mtime/size 缓存，避免每请求重复读取磁盘。
- 注册与邀请：设备登录新分配账号按真实来源 IP 限频，默认每 IP 每小时 20 个（`HG_DEVICE_REGISTER_LIMIT_PER_HOUR` 可调），超限返回 HTTP 429 `{code:4290,msg:"注册过于频繁，请稍后再试"}`；邀请绑定只接受已存在用户，未知邀请码返回“邀请码不存在或无效”，不再绑定幽灵邀请人。
- 内容与限流：评论正文截断 500 字、发帖正文截断 2000 字并限制图片 9 张/标签 10 个；评论 30 次/分钟/用户、发帖与投稿 5 次/分钟/用户、App 全局 600 次/分钟/用户，超限返回 429/业务频繁提示；通用官方代理 GET 增加 10 秒内存缓存（上限 200 条），降低上游压力。
- 视频与播放：`/api/app/vid/info` 缺少 `videoID` 返回 400，未知/无元数据的官方视频返回 404，不再回退本地 `HOME_VIDEOS[0]` 造成看错片；`m3u8` GET 只按已解锁/VIP 返回 preview/full，不再隐式扣金币，扣费解锁仅走 `/api/app/product/buy`、`/api/app/vid/play/consume` 等显式接口；播放计划/分片兜底解锁改为按当前请求 `uid` 查询，不再写死 `DEFAULT_UID`。
- 下载与异常分支：钱包区分 `downloadCount`（累计成功下载）、`downloadTodayCount`（今日下载）、`downloadRemain`（今日剩余）；`/api/app/mine/download/use` 异常时返回 `success:false,status:400`，不再返回成功；`/api/app/vid/play` 参数非法返回 `isCan:false`；后台调整下载额度只修改 `downloadRemain`，不再改动累计次数。
- 文件权限：`state.json` 写入与加载均收敛为 `0600`；部署时同步将线上 `official_token.txt` 设为 `hg-drama-api` 属主并 `chmod 600`。
- 验证：隔离实例自动化测试通过（注册限频、后台强密码登录、非法充值、内容截断与评论/发帖限频、下载累计/今日/剩余语义及异常分支、播放上报参数校验、未知视频 404、未知邀请码拒绝、默认兑换码失效、非 VIP 的 m3u8 不自动扣币且显式购买后扣 10 币解锁、`state.json` 异步落盘且权限 600）；`node --check server.js` 通过。

### 2026-12-31：安全加固（App 登录鉴权、试看防绕过、支付订单化、提现冻结）

- App 鉴权：所有 `/api/app/*`（除 `/api/app/mine/login`、`/api/app/ping/*` 与带票据媒体路径）必须携带登录返回的签名 token（兼容 `Authorization: Bearer <token>`、`x-token`、`token` 查询参数与 Cookie）。服务端从 token 解析 uid 并覆盖 query/body 中的 uid，禁止客户端伪造 uid 跨账号读写；无 token 或 token 失效返回 HTTP 401 `{code:4010,msg:"未登录或登录状态已失效"}`。
- 登录与资料：设备登录优先使用请求有效 token 的 uid，否则按设备标识分配/复用账号，不再信任 body.uid、不再回落到默认 1000001；登录 token 增加 30 天有效期。`/api/app/userDetail` 改为公开资料结构 `buildPublicProfile`，不再返回手机号、邮箱、登录 token、webToken、设备 token、注册 IP、IM token 等敏感字段。
- 播放鉴权：列表/详情返回的本地播放地址统一带 `uid` 与签名 `pt`（`localPlaybackUrl` / `signPlaybackAccess`），`/api/app/vid/m3u8/v/:id.m3u8` 必须带有效登录 token 或签名 `pt`，修改 uid 返回 403；试看上限 `previewCount` 在解析播放列表时预计算并持久化到播放计划，分片路由在解密前强校验 `previewCount`，播放计划过期/服务重启/越界索引均返回 403。
- 密钥接口：`/api/app/vid/key/(sec|m3u8sec)`、`/api/app/vid/sec`、`/api/app/vid/lsjsec`、`/api/app/vid/m3u8sec` 全部强制校验 `uid/vid/mode/ticket`，播放列表 `#EXT-X-KEY` URI 同步携带票据参数。
- 支付订单化：`/api/app/mine/recharge`、`/mine/topay`、`/product/buy` 改为先创建待支付订单（`status=0/payStatus=0`），下单不增加金币、不激活 VIP、不推进预售；非法/缺失套餐返回“商品不存在”，不再默认 6 元套餐；`/product/buy` 未识别到视频时默认失败（`ok=false`）。`/pay/mock/:orderId?t=<订单签名>` 校验签名后幂等结算订单，重复打开不重复发权益；新增 `POST /api/pay/callback/:channel`，使用 `HG_PAY_CALLBACK_SECRET` 对原始请求体做 HMAC-SHA256 验签，校验金额后幂等结算，重复回调返回 `alreadyPaid=true`。
- 提现：`/api/app/withdraw/order` 校验可提现余额并立即扣减余额、增加冻结金额并写待处理流水；后台 `POST /api/admin/withdrawal/update` 禁止重复处理（非待处理返回 409），通过时从冻结转已提现，拒绝时冻结金额退回可提现余额并写退款流水；兼容历史未冻结记录（处理时先补冻结，余额不足拒绝处理）。
- 任务与上传：`/api/app/task/do` 不再允许客户端直接把任务标记完成，固定返回业务错误 4009，任务完成仅由服务端真实事件写入；上传接口要求登录，扩展名按文件头/白名单仅允许 `jpg/jpeg/png/webp/gif/mp4`，文件名带 uid 前缀，单文件限制 20MB，单用户 10 分钟最多 30 次、最多 200 个文件或 200MB。
- 后台登录限流：按“管理员用户名 + 真实客户端 IP（优先 `cf-connecting-ip`/`x-forwarded-for`/`x-real-ip`）”累计 5 次失败锁定 10 分钟，并按客户端 IP 累计 20 次失败锁定 10 分钟，避免反向代理后所有管理员共享 127.0.0.1 被一起锁定。
- 后台登录限流补充：`adminClientIp` 不再信任客户端可伪造的 `cf-connecting-ip`/`x-real-ip`，只取 Caddy 追加的 `X-Forwarded-For` 最右侧真实来源 IP，防止伪造请求头绕过限流或污染 IP 计数。
- 订单列表状态：`/api/app/withdraw/order` 显式保留待支付订单 `status=0` 并返回 `statusText=待支付`，不再因 `status || 1` 误显示为已完成。
- 验证：本地隔离实例完成 4 组自动化测试（基础鉴权与上传/任务/购买默认失败、试看与密钥票据及支付/VIP/预售幂等、重启后试看越界与提现审核/后台限流/上传频控、提现拒绝退款补充）全部通过；`node --check server.js` 通过。

### 2026-12-31：内容浏览与播放链路统一改写

- 新增通用内容改写函数 `rewriteContentVideos`：递归识别视频对象（`newsType=SP`、存在 `sourceURL`/`h265Url` 等），统一改写到本地播放地址并补齐 `downloadUrl`、`h265DownloadUrl`、`m3u8`、`m3u8Url` 与 `downloadAllow: 1`。
- 接入范围：首页模块 `/api/app/modules/list/v2`、通用 `/api/app/*` GET 内容代理、社区推荐 `/api/app/vid/community/recommend`，以及收藏/点赞列表使用的 `socialResolveVideo` 缓存视频。
- 自动跳过图集（`newsType=IMG`）、短剧媒体/内容对象（含 `mediaType`、`videoUrl`、`previewVideoUrl`）和本地测试视频，避免误改图片地址或短剧字段。
- 新增内容搜索 POST 代理：`/api/app/search/list`、`/api/app/vid/library/search`、`/api/app/media/search`、`/api/app/media/library/search`，转发官方接口后同样执行短剧与视频地址改写。
- 已验证 `/api/app/recommend/vid/list` 返回视频的 `sourceURL` 与下载地址全部指向 `https://38.76.211.134`，搜索 POST 可正常返回加密响应。

### 2026-12-31：支付类型与下载能力

- 支付响应补齐客户端分流字段：`/api/app/mine/recharge`、`/api/app/mine/topay`、`/api/app/product/buy` 的在线支付分支返回 `mode: "url"` 与 `payType: "online_pay"`，客户端跳转本地模拟支付页，不再提示“没有找到支付类型的SDK”。
- 模拟支付页 `/pay/mock/<orderId>` 按订单类型区分提示：VIP 开通、预售卡更新、金币充值分别展示对应文案。
- 下载次数接口 `/api/app/mine/download/use` 由占位改为真实实现：VIP 每日额度 99999，扣减并记录下载记录，非 VIP 返回 `status: 400`。
- 钱包接口 `/api/app/mine/wallet` 按自然日同步下载额度，返回 `downloadCount`、`downloadRemain`、`downloadDay`、`downloadVip`；VIP 激活后自动补足额度。
- 新增短剧下载授权接口 `/api/app/media/drama/download/authorize`：校验会员/短剧卡/预售/单剧解锁权益，返回带本地 m3u8 地址的视频模型，支持内容 ID 与媒体 ID 两种参数。
- 视频列表与详情响应新增 `downloadUrl`、`h265DownloadUrl`、`m3u8`、`m3u8Url`，统一指向本地 `/api/app/vid/m3u8/v/<id>.m3u8`，并强制 `downloadAllow: 1`。
- 播放列表获取增加短剧内容 ID 兜底：通过 `/api/app/media_content/info` 解析 `videoUrl` / `previewVideoUrl` 后生成代理播放列表。

## 已实现接口

| 请求 | 用途 | 说明 |
| --- | --- | --- |
| GET `/healthz` | 服务健康检查 | 返回运行状态 |
| GET `/ping/domain`、`/ping/domain/refresh` | 启动域名配置 | 200 成功，`hash:false`，空配置列表 |
| GET `/api/app/ping/check` | 应用连通性检查 | `hash:true`，AES-256-CBC 加密 `{"response":"pong"}` |
| GET `/api/app/ping/domain`、`/ping/domain/refresh` | 应用域名与远程配置 | 保留官方 IMAGE/VID CDN 源，其余本地安全空配置 |
| POST `/api/app/mine/login` | 设备登录 | 按设备标识分配/复用账号并签发 30 天本地 token，除登录/ping 外所有 App 接口需携带 token |
| GET `/api/app/modules/list/v2` | 首页/频道模块 | 转发官方模块并改写本地播放地址 |
| GET `/api/app/vid/home/new/list` | 首页最新视频列表 | 转发官方分页列表，补齐本地下载地址 |
| GET `/api/app/vid/info` | 视频详情 | 转发官方视频详情，补齐本地播放与下载地址 |
| POST `/api/app/search/list`、`/vid/library/search` | 视频搜索/片库搜索 | 转发官方 POST 搜索请求并改写视频播放与下载地址 |
| POST `/api/app/media/search`、`/media/library/search` | 短剧搜索/片库搜索 | 转发官方短剧搜索并同步权益与播放字段 |
| GET `/api/app/vid/m3u8/v/:id.m3u8` | HLS 播放列表 | 必须带登录 token 或签名 `uid+pt`，官方 CDN 分片由服务端解密后按本地密钥重新加密下发，支持预览/完整模式 |
| GET `/api/app/vid/seg/:vid/:index.ts` | HLS 加密分片 | 校验 `uid`、`vid`、`mode`、`ticket` 后下发；试看分片在解密前校验 `previewCount`，越界返回 403 |
| GET `/api/app/vid/key/sec`、`/m3u8sec`、`/key/m3u8sec`、`/vid/sec`、`/vid/lsjsec` | HLS 解密密钥 | 返回 16 字节密钥，全部接口强制校验 `uid/vid/mode/ticket` 票据 |
| GET `/api/app/mine/info`、`/userInfo` | 个人资料 | 返回本地资料与 VIP 状态 |
| POST `/api/app/mine/updateUserInfo` | 修改个人资料 | 本地持久化 |
| GET `/api/app/mine/wallet` | 我的钱包 | 同步 VIP 每日下载额度并返回钱包与下载次数 |
| GET `/api/app/mine/currencys` | 充值套餐 | 本地充值套餐与金币/VIP/预售产品 |
| POST `/api/app/mine/recharge`、`/api/app/mine/topay`、`/api/app/product/buy` | 充值/购买 | 创建待支付订单（不立即加币/开通权益），返回 `mode: "url"` 与带签名的 `payUrl` |
| GET `/pay/mock/:orderId?t=<订单签名>` | 模拟支付页 | 校验订单签名后幂等结算订单并展示成功页；重复打开不重复发放权益 |
| POST `/api/app/mine/download/use` | 消耗下载次数 | VIP 每日 99999 次，真实扣减并记录 |
| POST `/api/app/media/drama/download/authorize` | 短剧下载授权 | 校验会员/短剧卡/预售/单剧解锁后返回视频模型 |
| GET `/api/app/media/drama/feed`、`/media/drama/*` 等 | 短剧内容 | 转发官方短剧接口并改写会员/解锁/播放权益 |
| GET `/api/app/media_content/info`、`/media_content/*` | 短剧内容详情 | 转发官方内容并同步试看、解锁和播放字段 |
| GET `/api/app/vid/*` 等 | 视频/首页内容 | 转发官方接口并改写为本地代理播放地址 |
| GET `/api/app/mine/*` | 个人中心 | 收藏、点赞、关注、作品、账单、公告、收益等本地接口 |
| POST `/api/app/mine/collect`、`/like`、`/follow` 等 | 收藏/点赞/关注 | 本地持久化并同步计数 |
| 社区相关接口 | 社区发帖、评论、点赞、收藏、关注 | 本地持久化存储与列表查询 |
| 签到、任务、积分商城、兑换码接口 | 运营功能 | 本地持久化，兑换码按账号/区服限制次数 |
| 会员、预售卡、短剧卡权益接口 | 商业化 | 金币解锁、VIP 免费看、短剧卡免费看、预售免费看、关闭试看短剧处理 |

## 播放与下载链路

1. 视频列表/详情从官方接口获取元数据，`sourceURL`、`downloadUrl` 等统一改写为 `https://38.76.211.134/api/app/vid/m3u8/v/<id>.m3u8`。
2. 播放列表接口按用户权益计算预览/完整模式，服务端从官方 CDN 拉取加密分片。
3. 服务端使用官方密钥解密分片，再使用本地播放密钥与固定 IV=0 重新加密，通过 `/api/app/vid/seg/<vid>/<index>.ts` 下发。
4. 下载功能复用同一套播放列表与分片链路：先调用 `/api/app/mine/download/use` 扣减次数，普通视频直接下载本地 m3u8；短剧先调用 `/api/app/media/drama/download/authorize` 获取授权后返回的视频模型，再入队下载。
5. 官方 CDN `sourceList` 保持不变；服务端不持久化保存视频分片，只保存播放列表缓存、密钥缓存与用户状态。

## 数据与配置

- 状态文件：`/var/lib/private/hg-drama-api/state.json`，保存用户钱包、VIP、预售、短剧解锁、下载记录、社区与运营数据。
- 官方令牌：`official_token.txt`（仅服务端配置，不提交 Git）。
- 关键常量：`OFFICIAL_API_BASE=https://hjjjjvbn.rlkfus.cn`，`OFFICIAL_CDN_HOSTS=https://mkkhsja.kuqawj.cn, https://sgdhsja.kuqawj.cn`，`LOCAL_PUBLIC_BASE=https://38.76.211.134`，`DEFAULT_UID=1000001`。
- 未命中路由返回 404，方法不匹配返回 405；不记录请求头、查询串或请求体明文。

## 测试与运行

- 语法检查：`node --check server.js`
- 单元测试：`node --test server.test.js`
- 线上服务：`systemctl status hg-drama-api` / `systemctl restart hg-drama-api`
- 日志查看：`journalctl -u hg-drama-api -n 200 --no-pager`

systemd 单元使用临时用户并仅绑定回环地址。TLS 由现有 Caddy 承载，IP 证书通过 ACME shortlived profile 自动申请和续期。

## 2026-12-31 动漫书架与已购内容

- 新增动漫/漫画/小说/图集书架接口：`GET /api/app/media_bookshelf/list` 查询本人书架，`POST /api/app/media_bookshelf/add` 添加收藏，`GET|POST /api/app/media_bookshelf/del` 删除收藏；数据按 `uid` 持久化到 `state.json` 的 `mediaBookshelf`。
- 新增 `GET /api/app/media/my_buy`（兼容 `GET /media/my_buy`）返回已购动漫内容，数据来自用户 `mediaBuys`；空列表按官方口径返回 `list:null, hasNext:false, total:0`。
- 兼容收藏按钮可能复用 `/api/app/comment/send` 的无正文请求：当请求不含评论文本且携带 `likeType` 时按书架删除处理，携带媒体 ID 时按书架添加处理。
- 添加书架时会优先使用请求内嵌的媒体对象；仅传 ID 时尝试调用官方 `/api/app/media/info?id=<id>` 补全标题与封面，失败则保留本地精简记录。
- 验证：`node --check server.js` 通过；线上测试 `list` 空列表、`add`、`list` 返回记录、`del` 后恢复空列表、`my_buy` 空列表均正常，服务 `hg-drama-api` 为 `active`。

## 2026-12-31 个人中心与运营接口补齐

- 意见反馈：`POST /api/app/mine/feedback` 将反馈内容、联系方式、图片持久化到用户 `feedback` 与全局 `feedback`；`GET` 可查询本人反馈记录。
- 作品删除：`/api/app/mine/publish/delete` 按作品 ID 校验作者后删除帖子并清理关联评论。
- 邀请体系：`/api/app/userinvite/info` 为每个用户生成固定邀请码（如 `HGxxxx`），返回邀请人数与列表；`/api/app/userinvite/userlist` 分页返回已绑定邀请用户；`/api/app/mine/inviteBind` 校验邀请码、禁止自邀和重复绑定，并记录邀请关系与邀请人记录。
- 账单与收益：`/api/app/mine/zhangdan` 按月份返回交易明细、收入和支出汇总；`/api/app/mine/iIncomes` 返回正向收益/奖励/充值记录。
- 提现与充提记录：`GET|POST /api/app/withdraw/order` 支持查询充提列表和提交提现申请，提现记录写入用户 `withdrawals` 与交易流水。
- 背包与优惠券：`/api/app/backpack` 汇总积分兑换物品、观影券和优惠券；`/api/app/coupon/list` 返回可用优惠券及观影券。
- 分享与证书：`/api/app/share/output` 生成并记录分享链接；`/api/app/mine/certificate/qr` 返回证书二维码信息。
- 账号迁移状态：`/api/app/mine/migration/status|verify|confirm|cancel` 维护用户迁移状态机并持久化。
- 验证：Syntax 检查通过；线上测试反馈提交/查询、邀请码绑定及邀请列表、账单/收益、提现申请与查询、背包/优惠券、分享输出、证书二维码、迁移状态查询与验证均返回正常，`hg-drama-api` 为 `active`。

## 2026-12-31 直播、AI与支付引导接口转发

- 扩展官方 POST 代理：支持 `/api/app/live/*`（直播模块、主播列表、推荐、观看详情）、`/api/app/ai/*`、`/api/app/ai_text_to_novel/*`、`/api/app/aimatev2/*`、`/api/app/aiplaza/*`，统一携带官方令牌转发并解密返回。
- 直播接口增加安全兜底：官方返回参数错误或非对象结构时返回空列表结构 `{list:[],hasNext:false,total:0,community_module:null}`，观看接口返回离线占位结构，避免客户端解析异常。
- 支付引导：`GET /api/app/payment/guide` 携带查询参数转发官方，异常时返回本地禁用配置；`POST /api/app/payment/guide/impression` 本地记录曝光并返回成功。
- 好友列表：`GET /api/app/friend/list` 基于本人关注、粉丝及邀请绑定关系返回好友列表，字段兼容 `friendId/uid/name/portrait/remark`。
- 上传配置：`GET /api/app/sts/upload/config` 返回本地存储上传配置，上传地址指向现有 `/api/app/vid/uploadStatic`。
- 验证：`node --check server.js` 通过；线上 GET AI 模型列表/分类列表/记录列表正常返回，直播 POST 接口返回安全空结构，支付引导曝光、好友列表、上传配置均正常，`hg-drama-api` 为 `active`。

## 2026-12-31 接口审计补齐

- 新增 `POST /api/app/vid/play` 播放上报接口，记录用户播放行为到 `playRecords`；新增 `/api/app/vid/uploadDotJson` 返回成功。
- 补齐 IM 基础 REST 接口：`/api/app/im/token`、`/api/app/im/user-id`、`/api/app/im/friend/ensure`、`/api/app/im/message/send`、`/api/app/im/ad`、`/api/app/im/domains/config`，IM 开关仍保持 `imEnabled:false`。
- 新增 `/api/app/ping/store_url` 本地占位返回；新增 `/api/app/userDetail/batch` 本地批量用户资料查询。
- 说明：直播官方接口当前返回参数错误，已做安全空数据兜底；真实广告 SDK、短信验证码、手机号一键登录、IM 长连接、真实支付 SDK 不在本轮范围内。

## 2026-12-31 直播真实数据接入

- 排查确认官方直播接口必传 `time`（秒级时间戳），主播列表额外需要 `id`（国家模块 ID）、`tagId`、`showType=20`、`pageNumber`、`pageSize`。
- `/api/app/live/*` POST 转发时自动补齐：`time`、`anchor/watch` 的 `id`、`anchor/list` 的缺省 `id`/`tagId`/`showType=20`/分页参数，修复此前官方返回 `Param error` 的问题。
- 直播官方异常兜底结构调整为：模块接口 `{module:[],recom:[]}`，主播列表 `{list:[],hasNext:false,total:0}`，观看详情返回空主播字段对象。
- 线上验证：直播模块返回 7 个国家模块、6 组推荐主播；按国家模块查询主播列表返回 20 条真实主播且 `hasNext:true`；观看详情返回真实主播昵称、在线状态、HLS 地址和观看人数，`hg-drama-api` 为 `active`。

## 2026-12-31 全接口自测与修复

- 新增 `/api/app/vid/lsjsec` 密钥接口（16 字节原始密钥，带缓存），修复客户端请求该密钥接口返回 502 的问题。
- `/api/app/mine/topay` 与 `/api/app/mine/recharge` 普通金币充值分支补充 `mode:"url"`、`payType:"online_pay"`、`payUrl/url`，与 VIP/预售在线支付分支保持一致。
- `/api/app/media/search` POST 兼容：官方仅支持 GET，POST 时自动将请求体参数转为查询参数调用官方 GET，避免 502。
- `/api/app/ai/undress/list` 兼容：POST 自动转官方 GET 并补齐 `tagId`、`showType=10`、`pageNumber`、`pageSize`；GET 补齐默认分页参数，并在官方返回异常数组时兜底 `{count:0,list:[]}`。
- `/api/app/mine/publish/delete` 返回 `deleted`、`msg`、`id` 字段；`/api/app/userDetail` 支持 `viewerUid/myUid` 计算关注状态。
- 线上全量自测 183 项：基础健康检查、配置、首页/模块/内容浏览、视频详情与真实播放列表/密钥/分片、搜索、短剧 feed/详情/下载授权、VIP/短剧卡/预售/金币解锁/模拟支付、签到任务积分兑换码、个人中心/邀请/账单/提现/背包/券/分享/证书/迁移、上传/社区/评论/点赞/收藏/关注/好友、AI 列表、直播模块/主播列表/观看、IM 基础接口、登录与 HTTPS 公网入口均通过；重复领取/重复绑定返回正常业务拦截码。

## 2026-12-31 多账号设备登录与数据隔离

- 设备登录 `/api/app/mine/login` 在请求未显式携带 `uid` 时，按设备标识解析独立账号：优先读取请求体的 `devID/devId/deviceID/deviceId/uuid/did`，其次解析请求头 `x-user-agent/user-agent/x-device-id/deviceid/devid/x-devid`（先 URL 解码再匹配 `DevID=...`）；映射持久化到 `appState.deviceAccounts`，分配序列持久化到 `nextLocalUid`。
- 主设备 DevID `hj2_5c931374d8f6d7f0` 固定映射主账号 `1000001`；未知新设备自动分配从 `2000001` 起的独立 `uid`，同一设备重复登录返回同一账号；显式传入 `uid` 的请求保持原有逻辑。
- 邀请绑定 `/api/app/mine/inviteBind` 与账号迁移 `/api/app/mine/migration/status|verify|confirm|cancel` 的写操作同时兼容查询参数 `uid` 与请求体 `uid`，修复未带查询参数时写入默认主账号的问题，保证邀请关系与迁移状态按账号隔离。
- 多账号隔离自测 51 项全部通过：主账号 `1000001` 与新设备账号 A（`2000004`）、B（`2000005`）均可登录并拉取首页 12 个视频；新账号初始仅试看，主账号 VIP 可看完整内容；金币充值与解锁、会员购买与到期时间、播放模式、分片票据（跨账号返回 403）、下载额度、预售卡、收藏、动漫书架、关注/好友、作品发布与删除、反馈、个人资料、邀请码与邀请关系、账号迁移、签到、积分记录、任务状态、账单、提现均按账号隔离；A/B 各自可独立开通会员获得完整播放，主账号钱包与会员数据不受测试影响。
- 验证：`node --check server.js` 通过；线上重启 `hg-drama-api` 后状态 `active`，多账号测试 51/51 通过；早期自测误写入主账号的邀请绑定关系已清理恢复。

## 2026-12-31 后台管理系统与 MySQL 数据库部署文档

- 新增后台管理单页：`GET /admin`（仓库文件 `admin.html`），提供管理员登录、概览、用户管理、订单、资金流水、提现审核、社区与反馈、兑换码、内容与系统信息、操作审计。
- 后台接口：`POST /api/admin/login`、`POST /api/admin/logout`、`GET /api/admin/me`、`GET /api/admin/overview`、`GET /api/admin/users`、`GET /api/admin/user?uid=`、`POST /api/admin/user/update`（`adjustWallet/setVip/setPresale/unbindInvite/updateProfile`）、`GET /api/admin/orders`、`GET /api/admin/transactions`、`GET /api/admin/community?tab=posts|comments|feedback`、`POST /api/admin/post/delete`、`POST /api/admin/comment/delete`、`POST /api/admin/feedback/update`、`GET /api/admin/withdrawals`、`POST /api/admin/withdrawal/update`、`GET /api/admin/redeem-codes`、`POST /api/admin/redeem-code/save`、`POST /api/admin/redeem-code/delete`、`GET /api/admin/content`、`GET /api/admin/audit`。
- 后台鉴权：登录返回 64 位随机 token，`Authorization: Bearer <token>` 调用接口，内存会话 12 小时有效；登录失败 5 次封禁 10 分钟。管理员账号密码通过 systemd 环境变量 `HG_ADMIN_USER` / `HG_ADMIN_PASSWORD` 配置，未设置时默认 `admin / HgAdmin@2026`，生产环境已使用强密码覆盖。
- 后台修改直接作用于服务进程的 `appState` 并 `saveAppState()` 写入 `state.json`，客户端接口实时生效；所有写操作写入 `adminAuditLogs` 并可在“操作审计”查看；停用的兑换码客户端兑换会返回“兑换失败”。
- 新增 MySQL 部署文档 `docs/SQL_DEPLOYMENT.md` 与建库建表脚本 `sql/schema.sql`：数据库 `huangguo_drama`（MySQL 8.0+ / utf8mb4），共 32 张表，覆盖用户、设备映射、钱包、会员、预售、订单、流水、解锁、点赞收藏关注、书架、签到任务、积分兑换、提现、反馈、社区、下载、迁移、后台账号与审计等；文档写明每张表字段、部署授权、导入验证、备份恢复与 `state.json` 映射。当前线上运行时仍以 `state.json` 为权威存储，SQL 用于后续迁移和报表持久化。
- 验证：`node --check server.js` 通过；临时 MySQL 实例执行 `schema.sql` 成功创建 32 张表；本地临时实例验证后台登录、全部读写接口与 state.json 持久化；线上 `GET /admin` 返回 200，登录/概览/用户/订单/反馈/提现/兑换码/审计接口正常，`/healthz` 与客户端设备登录无回归，`hg-drama-api` 为 `active`。

## 2026-12-31 修复短剧频道配置导致短剧页为空

- 问题原因：`DOMAIN_CONFIG.dramaChannelConfig` 为旧配置，`bottomTabTitle` 为空、`tabs` 为空，导致客户端短剧频道没有可用 `moduleId`，请求 `/api/app/media/drama/home` 时未带 `moduleId`，官方接口只返回空结构，短剧页显示为空。
- 修复：将 `dramaChannelConfig` 更新为官方当前配置：标题「短剧」，保留 `live`、`douyin` 入口，补齐 `ai_drama`（AI短剧，`6a9bf75234f94ed003a8fc63`）和 `hot_drama`（热门短剧，`6a9bf63934f94ed003a8fc60`）的 `moduleId`。
- 验证：`node --check server.js` 通过；`/api/app/ping/domain` 返回新的短剧频道配置；带对应 `moduleId` 的 `/api/app/media/drama/home` 均返回包含 `banners/grid/topics` 的完整数据；服务 `hg-drama-api` 状态 `active`。

## 2026-12-31 补齐预售金币视频列表与首页缺失配置

- 修复 `GET /api/app/video_gold_coin/list`：此前接口写死返回空 `list`，导致预售页/金币视频页没有内容。现转发官方同接口（默认补齐 `pageNumber=1&pageSize=20`），将真实列表的 `vidId` 映射为本地播放地址并保留本地预售 `activityDetail` 状态；官方异常时回退原空列表兜底。线上返回 8 条真实预售视频。
- 补齐 `DOMAIN_CONFIG` 中缺失或为空的官方展示配置：`jgArea`（精选区 5 项）、`hotSearchTerms`（8 个热搜词）、`searchHintWord`（7 个搜索提示词）、`bannerJump`/`bannerJumpList`（升级横幅）、`advancePage`（预售页背景/按钮素材）、`shortDramaEntryPopupEnabled`、`personalCenterBackground`、`signIcon`、`darkWebImg`/`darkWebIconName`、`darkWebVipName`/`privateZoneVipName`、`ads`、`louFengH5`、`dataBuriedPoint`、`qmdlUrl`、`aiMateH5`、`returnSaleVipIds`、`reportUrl`、`reportSdkConfig`、`aiSwitchConf`，并将 `sourceList` 对齐官方完整类型（含 FAQ、GUIDE、AppStore、TELEGRAM、WELFARE、ACT、PROXYRULE、SHARE、LAND、QRCODE、preSaleBgImg、AUDIO），官方 CDN 线路保持不变。
- 保留本地支付/预售逻辑：`advanceStatus` 仍由本地 `/api/app/product/advanceStatus` 动态返回，`paymentStatusPopup`/`paymentGuide` 等支付引导配置未改动。
- 验证：`node --check server.js` 通过；`/api/app/ping/domain` 返回 `jgArea=5`、`hotSearchTerms=8`、`advancePage.pageBackground` 非空、`bannerJumpList=2`、`sourceList` 含 15 种类型；`/api/app/video_gold_coin/list` 返回 `total=8, list=8` 且首条播放地址指向本地 `/api/app/vid/m3u8/v/<vid>.m3u8`；短剧 `media/drama/home` 仍返回 `banners=20, grid=20`；服务 `hg-drama-api` 为 `active`。

## 2026-12-31 排行榜接口本地兜底

- 官方 `/api/app/vid/ranking` 当前返回 `{list:null,hasNext:false}`，导致客户端排行榜页空白。新增本地兜底：优先返回官方列表；官方为空时取官方首页真实视频（`/api/app/vid/home/new/list?pageNumber=1&pageSize=50`），按顺序写入 `vidStatus.todayRank` 排名（1~50），按客户端 `pageNumber`/`pageSize` 分页返回 `{list,hasNext}`。
- 排行榜视频通过 `rewriteContentVideos` 改写为本地播放地址 `/api/app/vid/m3u8/v/<vid>.m3u8`，并保留本地解锁/VIP 状态。
- 验证：`node --check server.js` 通过；`/api/app/vid/ranking` 第 1 页返回 20 条、`hasNext:true`、首条 `todayRank=1` 且播放地址为本地 m3u8；第 2 页 `pageSize=10` 返回 10 条且首条 `todayRank=11`；`hg-drama-api` 为 `active`。

## 2026-12-31 公告、更新标记与下载地址接入真实数据

- 修复 `GET /api/app/mine/announce/list`：此前固定返回 `[]`，导致公告/消息页无内容；现转发官方公告接口，线上已返回 1 条官方公告（失败时回退空数组）。
- 修复 `GET /api/app/content/update-markers`：此前固定 `modules:[]`，现转发官方模块更新时间标记，首页/短剧模块更新检测可正常使用（失败时回退旧结构）。
- 修复 `GET /api/app/ping/store_url`：此前返回空对象，官方实际返回字符串下载地址；现转发官方地址（类型保持字符串，失败时回退 `https://hgdj2.cyou/`）。
- 复查剩余配置差异：`advanceStatus` 动态状态由本地 `/product/advanceStatus` 控制、`paymentStatusPopup`/`paymentGuide` 保持本地禁用策略、`recommendVipIds` 中商品 ID 不在本地会员商品列表内暂不启用、`broadcast` 需要长连接广播暂不开启。
- 验证：`node --check server.js` 通过；线上 `/api/app/mine/announce/list` 返回 1 条公告，`/api/app/content/update-markers` 返回官方 `modules` 标记，`/api/app/ping/store_url` 返回官方字符串地址；`hg-drama-api` 为 `active`。

## 2026-12-31 推荐列表与短剧空 Tab 兜底

- 修复 `GET /api/app/vid/recommend/list`：官方接口返回空 `list`（客户端频繁调用用于推荐/热榜列表），新增本地兜底：官方为空时取官方首页真实视频，按 `pageNumber/pageSize` 分页返回，并写入当前 `updatedAt`；播放地址改写为本地 m3u8。
- 修复短剧频道空的 `热门短剧`（`6a9bf63934f94ed003a8fc60`）与 `AI短剧`（`6a9bf75234f94ed003a8fc63`）模块：官方返回 `enabled:false` 空数据；新增 `/api/app/media/drama/home` 本地兜底，空模块时复用官方 `优质短剧` 模块（`6ad5e781d7e9ef93f321ed2b`）的 20 条 grid、20 条 banners、8 个 topics，并将 `moduleId` 保持为请求的 tab，执行 `rewriteDramaPayload`/`socialRewritePayload` 保持本地播放与社区改写。
- 验证：`/api/app/vid/recommend/list` 返回 `list=20, hasNext=true, updatedAt` 非空且首条为本地 m3u8；短剧四个模块 `黄果原创/优质短剧/热门短剧/AI短剧` 均返回 `enabled:true, banners=20, grid=20, topics=6~8`；`node --check server.js` 通过，`hg-drama-api` 为 `active`。

## 2026-12-31 广告 SDK 接口转发与其余模块复查

- 修复 `/api/app/ads/bootstrap`、`/api/app/ads/click/stat` 等广告接口：此前 POST 请求未在转发白名单内导致 405/5020，客户端广告 SDK 无法初始化；现已加入 POST 转发白名单，POST `/api/app/ads/bootstrap` 返回 200（官方当前返回 `{"enabled":false}`）。
- 复查直播接口：`POST /api/app/live/module/list/91porn` 返回 7 个分类；带分类 id 的 `live/anchor/list/91porn` 与真实主播 id 的 `live/anchor/watch/91porn` 均返回真实主播列表和播放地址。
- 复查 AI 接口：`ai/mod/list`、`ai/mod/v2/list` 正常返回模型/分类；任务、积分、签到、钱包、账单、邀请、会员商品接口均有数据。
- 记录：单个视频 `66fde468ea4fb7e3f6bd8f5a` 的 m3u8 仍返回 502（上游片源/CDN 问题，非路由问题）；`/api/app/aimatev2/url` 官方上游暂不可用。
- 验证：`node --check server.js` 通过，`hg-drama-api` 为 `active`。

## 2026-12-31 修复至尊卡直播权益未生效

- 问题原因：会员购买/发放只写入 `vip`，登录资料 `buildLoginProfile` 仅回填 `isVip/vipLevel/vipName/vipExpireDate` 等字段，`broadcastExpire` 一直保持默认 `0001-01-01T00:00:00Z`，`hasWhoringCard` 与 `whoringCard.hasWhoringCard` 一直为 `false`；客户端直播页按直播权益字段判断时，持有至尊永久卡仍被当作未解锁直播。
- 修复：`buildLoginProfile` 对有效会员同步回填 `broadcastExpire = vipExpireDate`、`hasWhoringCard = true`、`whoringCard = {hasWhoringCard:true, detailInfo:[]}`；会员过期或关闭后自动恢复默认值，不影响普通账号。
- 验证：`node --check server.js` 通过；本地构造 `1000001`（至尊永久卡）登录资料返回 `broadcastExpire=5312-06-15T01:15:24.443Z`、`hasWhoringCard=true`、`whoringCard.hasWhoringCard=true`；非会员账号仍为默认未解锁；线上部署后登录主账号 `1000001` 验证字段已生效，直播模块/主播列表/观看接口正常，`hg-drama-api` 为 `active`。

## 2026-12-31 修复片源失效视频导致推荐/短剧加载失败

- 问题定位：日志中 `GET /api/app/vid/m3u8/v/681b689505828daa49ed4d8c.m3u8` 返回 502；官方上游 `vid/info` 返回的片源地址经 `h5/m3u8` 拉取时固定返回 `400 {"data":"","msg":"文件系统异常"}`（两个官方 CDN 均相同），属于该视频上游源文件缺失，不是本地代理鉴权或转码问题。
- 修复：新增片源失效黑名单 `badPlaybackVideos`，官方 `h5/m3u8` 返回 400/404/410 时自动记录该视频 ID（24 小时，最多 500 条），列表接口改写 `rewriteContentVideos` 时自动从 `list` 数组和 `vInfos` 数字键集合中过滤掉失效视频，避免客户端反复加载同一坏片；当前已确认失效的 `681b689505828daa49ed4d8c` 预置 7 天过滤，到期会自动重试，上游恢复后可重新展示。其他视频详情与播放接口不受影响，也不做错片替换。
- 验证：`node --check server.js` 通过；本地临时实例验证 `/api/app/recommend/vid/list` 连续 8 次均返回 200、20 条且播放地址改写为本地 m3u8，未再出现失效视频 ID；`/api/app/media/drama/home?moduleId=6a9bf75234f94ed003a8fc63` 仍返回 `enabled:true`、20 条；线上部署后推荐列表、AI 短剧模块与直播接口均正常，`hg-drama-api` 为 `active`。


## 2026-12-31 修复短剧剧集播放地址未改写导致视频资源加载失败

- 问题定位：客户端播放短剧剧集时直接使用 `media_content/info`、`media_content/list` 返回的 `videoUrl/previewVideoUrl`。此前这两个字段仍是官方相对路径（如 `JHA-4002/tk1/...m3u8`），客户端会请求 `/api/app/vid/h5/m3u8/<source>` 与 `/api/app/vid/sec`，密钥请求缺少本地播放票据返回 403，表现为「视频资源加载失败」；同时本地 VIP 对收费且关闭试看的剧集强制改为 `canPlay=true/hasBuy=true`，但官方不返回任何 `videoUrl`，客户端会请求空的 `/api/app/vid/h5/m3u8/` 返回 404。
- 修复：`applyDramaContentEntitlement` 仅在存在可用片源（`videoUrl/previewVideoUrl` 或本地已存 `dramaUnlocks` 片源）时才标记可播，并将可播剧集的 `videoUrl/h265Url/previewVideoUrl` 改写为本地播放地址 `/api/app/vid/m3u8/v/<contentId>.m3u8?uid=...&pt=...`；无片源的关闭试看收费集保持未解锁/付费墙状态，不再伪解锁后触发空地址请求。未解锁但有试看的剧集仅改写 `previewVideoUrl` 为本地地址。`media_content/info` 写入 `mediaContentCache` 时改为深拷贝，避免改写后的本地播放地址污染缓存导致 m3u8 递归拉取。`isVideoUnlocked` 增加本地 `dramaUnlocks` 判定，保证单独购买短剧单集的用户走完整播放模式。
- 验证：`node --check server.js` 通过；本地临时实例验证 VIP 与普通账号打开免费集 `6aba71eb7023c0eca8f3965f` 返回本地 m3u8 地址，m3u8 108 个分片、密钥返回 200/16 字节、首个分片返回 200/268288 字节；关闭试看收费集 `6aba71eb7023c0eca8f39660` 返回 `canPlay:false`、`videoUrl:""`、保留 paywall，不再出现空地址播放；开启试看的收费集可正常返回本地 m3u8；`media_content/list` 列表内容同步改写。线上部署后复测免费集播放链路正常、`hg-drama-api` 为 `active`。


## 2026-12-31 修复首页/视频模块/下载/分享/证书/签到等模块遗留问题

- 首页最新视频 `/api/app/vid/home/new/list`：转发上游前移除 `uid` 并补齐分页参数，结果统一走 `rewriteContentVideos` 改写本地播放地址、过滤 `badPlaybackVideos` 失效片源，修复首页仍可能展示坏片或未改写地址的问题；`video_gold_coin/list` 同步过滤失效 `vidId`。
- 视频模块 `/api/app/vid/module/<moduleId>`：客户端未带 `pageNumber/pageSize` 时上游返回 `[{},{}]` 空占位，服务端默认补 `pageNumber=1&pageSize=20` 后再转发，模块列表正常返回 `allVideoInfo` 并完成本地播放地址改写。短剧专题 `/api/app/media/drama/topic/works` 同样补齐默认分页。
- 短剧下载授权 `/api/app/media/drama/download/authorize`：增加实际片源校验，关闭试看且无源剧集返回 `status:400`「当前剧集暂无可下载片源」，不再返回必然 502 的下载地址。
- 分享与证书落地页：`/share/output` 生成的分享链接、`/mine/certificate/qr` 生成的证书验证链接此前均 404，新增 `/share/<id>` 与 `/mine/certificate/<code>` 轻量 HTML 页面并做 HTML 转义。
- 签到补领 `/api/app/checkin/claim_vip`：GET/HEAD 仅返回空对象，不再通过读请求触发补领奖励，保留 POST 正常补领。
- 验证：`node --check` 通过；隔离实例验证首页 10 条视频均为本地 m3u8 地址且无坏片，视频模块无参请求返回 20 条 `allVideoInfo`，EP1 下载授权成功 / EP2 返回无片源提示，分享页与证书页返回 200 text/html，GET 补领不修改 `vipClaimDate`。线上部署后复测视频模块、分享/证书页与下载授权正常，`hg-drama-api` 为 `active`。


## 2026-12-31 修复评论点赞、收藏/点赞列表、任务领取与已购短剧记录

- 评论点赞/点踩：`/api/app/thumbsUp`、`/api/app/thumbsDown` 之前只解析视频/帖子 ID，客户端传 `cmtId/commentID` 时被忽略，表现为评论点赞无反应；现优先识别评论 ID 并写入用户点赞记录，`comment/list`、`comment/info` 的 `isLike/likeCount` 同步生效。
- 收藏/点赞列表：`/api/app/mine/collect/infoList`、`/api/app/mine/like` 及 `GET /api/app/mine/collect` 对未命中缓存的视频统一异步调用官方 `vid/info` 补全标题封面并改写本地播放地址，避免重启后显示「已保存内容」空白卡片；官方查询失败时回退原记录，不阻塞列表返回。
- 任务中心：`/api/app/task/do` 支持无需服务端校验的客户端任务（红包雨、每日广告点击+5积分、下载APP+10积分），`/api/app/task/receive` 对这三类任务也允许直接领取，仍按每日一次（下载APP仅一次）防重复；其余评论、发帖、邀请、VIP、充值、绑定手机等任务继续要求真实服务端行为完成。修复红包雨 `startAt/endAt` 原来固定 `02:00~02:01` 导致全天多数时间不可见/不可用的窗口，改为当日 `00:00:00~23:59:59`；一次性「金币充值+30积分」仅统计已支付充值订单，不再被未支付订单误触发完成。
- 已购短剧：`spendCoinsForDrama` 解锁单集时同步写入用户 `mediaBuys`（包含 `mediaId`、`contentId`、标题、封面、播放时长、集数等），`/api/app/media/my_buy` 不再始终返回空列表。
- 验证：`node --check server.js` 通过；隔离实例验证评论点赞/取消后 `isLike` 与 `likeCount` 正确变化，收藏列表可返回真实标题封面，广告任务 `task/do`→`task/receive` 成功加 5 积分且重复领取被拒，邀请任务仍拒绝客户端伪造完成，模拟充值到账后购买短剧单集成功扣币且 `media/my_buy` 返回对应记录。线上部署后任务窗口、短剧首页、金币视频列表与健康检查正常，`hg-drama-api` 为 `active`。


## 2026-12-31 修复评论点赞混入“我的喜欢”列表

- 问题：手机端给评论点赞后，该评论 ID 被写入用户视频喜欢表 `likes`，打开「我的喜欢」会把评论 ID 当视频解析，显示「已保存内容」占位卡片。
- 修复：评论点赞改存独立字段 `user.commentLikes`，`comment/info`、`comment/list` 的 `isLike/likeCount` 兼容读取旧记录；`thumbsUp/thumbsDown` 通过评论 ID 特征（`c+数字` 或已存在本地评论）区分评论与视频/帖子，不再混写；`/api/app/mine/like` 自动把历史误存的评论 ID 从 `likes` 迁移到 `commentLikes` 并清理视频喜欢列表。
- 验证：真机复测评论点赞数 0→1 正常，「我的喜欢」不再出现「已保存内容」占位而显示正常空状态；部署后服务 `hg-drama-api` 为 `active`。

## 2026-12-31 修复 lsjsec 密钥类型视频分片解密失败

- 问题定位：逐条探测 155 个首页/金币/视频模块视频，发现 `69cf4345ca8277854360cc61` 的 m3u8 正常返回但首个分片请求返回 502，服务端日志为 `[seg] ... ERR ... bad decrypt`。官方播放列表使用 `#EXT-X-KEY:URI="/api/app/vid/lsjsec"`，而 `keyTypeFromPlaylist`、`parseSegmentPlan` 仅识别 `m3u8sec` 与 `sec`，把 `lsjsec` 当作 `sec` 密钥解密导致失败。
- 修复：补充 `lsjsec` 密钥类型识别（`keyTypeFromPlaylist` 与 `parseSegmentPlan`），分片解密及本地播放票据密钥接口统一使用官方 `lsjsec` 密钥；原有 `sec` / `m3u8sec` 逻辑不变。
- 验证：`node --check server.js` 通过；重启部署后复测 `69cf4345ca8277854360cc61` 的 m3u8、密钥、分片均 200，使用返回密钥按 IV=0 解密后首字节为 `0x47`（有效 TS）；同时回归 `69e982bff3399ec50220e4e9`（sec）与 `6a705a76713e74c6c571aba1`（m3u8sec）播放链路均正常；155 个视频中仅该视频受 lsjsec 影响，修复后全部通过 m3u8 + 密钥 + 首分片验证。


## 2027-01-01 上游媒体重试/限流与社区推荐上游错误校验

- 媒体上游重试与并发限制：为官方 m3u8、密钥、分片上游请求增加统一 `mediaUpstreamFetch`，全局并发上限 4、最多重试 2 次（对 408/429/500/502/503/504 与网络超时进行 300ms/600ms 退避重试），保留 `official HTTP <status>` / `segment HTTP <status>` 错误语义；修复多用户并发预加载时官方上游短时 502 直接透传给客户端的问题。
- 社区推荐错误校验：`officialApiJson` 支持 `requireSuccess` 校验官方返回 `code`，`/api/app/vid/community/recommend` 在官方返回 `code:4001` 等非 200 状态时不再把占位数组当作空列表成功结果，改为记录 `[community] official recommend unavailable: ...` 告警并回退本地帖子列表。
- 验证：`node --check server.js` 通过；辅助测试验证 502 重试后成功、404 不重试、12 路并发上游最大并发为 4；线上重启后主账号登录、首页、社区接口均返回 200，社区官方 4001 已输出告警日志；6 路并发 m3u8 全部 200，`lsjsec` 视频 m3u8/密钥/首分片链路正常。


## 2027-01-01 官方 token 健康检查与过期告警

- 新增 `checkOfficialTokenHealth`：服务启动约 3 秒后及之后每 10 分钟（可用 `HG_TOKEN_CHECK_INTERVAL_MS` 调整，最小 1 秒）调用官方首页轻量接口验证 `official_token.txt` 是否有效；失败时记录一次 `[official-token] invalid or expired; update official_token.txt: ...` 告警，恢复后记录 `[official-token] valid again`。
- `/healthz` 增加 `officialToken`（`unknown/ok/invalid`）与 `officialTokenCheckedAt`，便于外部监控判断官方 token 状态。
- 验证：`node --check server.js` 通过；重启后 `/healthz` 从 `officialToken:"unknown"` 更新为 `officialToken:"ok"` 且 `checkedAt` 正常；首页、社区、6 路并发 m3u8 与 `lsjsec` 播放链路回归正常，`hg-drama-api` 为 `active`。


## 2027-01-01 关闭广告模块

- 域名配置 `DOMAIN_CONFIG.ads.adsInfoList` 清空为空数组，`/api/app/ping/domain` 与 `/ping/domain/refresh` 不再下发启动页/弹窗广告数据。
- 拦截 `/api/app/ads/` 全部接口，不再转发官方广告 SDK：`POST /api/app/ads/bootstrap` 返回 `{"enabled":false}`，`GET /api/app/ads/list` 返回 `{"ads":[]}`，其他广告接口返回空对象 `{}`。
- 验证：`node --check server.js` 通过；线上 `/api/app/ping/domain` 返回 `ads.adsInfoList=0`、`ssp=false`；`/api/app/ads/bootstrap` 返回 `enabled:false`，`/api/app/ads/list` 返回 `ads:[]`，首页仍正常返回视频，`hg-drama-api` 为 `active`。


## 2027-01-01 完整播放分片改走官方 CDN 直连（混合模式）

- 完整播放（`mode=full`）的 m3u8 中不再把 TS 分片改写为本地 `/api/app/vid/seg/...` 代理地址，而是返回官方播放列表里的 CDN 签名分片地址（`mkkhsja.kuqawj.cn` / `sgdhsja.kuqawj.cn`，带 `md` 过期签名），客户端直接向官方 CDN 拉分片，节省服务器带宽。
- 播放列表和密钥仍走本地严格鉴权：m3u8 由本地服务端按 `uid + vid + mode + ticket` 鉴权生成；`#EXT-X-KEY` 的 URI 仍改写为本地 `/api/app/vid/<keyType>` 密钥接口，并保留官方原播放列表的 `IV` 与 `MEDIA-SEQUENCE` 语义，确保客户端用本地密钥按官方 IV 解密 CDN 分片。
- 试看模式（`mode=preview`）与异常回退路径仍走本地 `/api/app/vid/seg/...` 代理，试看时长和严格鉴权逻辑不变；设置环境变量 `HG_DIRECT_CDN_SEGMENTS=0` 可一键回退全量本地代理。
- 验证：`node --check server.js` 通过；线上主账号验证 `lsjsec`（显式 IV）、`sec`（无 IV）、`m3u8sec` 三个视频的 m3u8 均返回官方 CDN `.ts` 地址，本地密钥接口返回 16 字节，直接访问 CDN 分片返回 200，按本地密钥与官方 IV 解密后首字节均为 `0x47`；试看模式仍返回本地代理分片地址，`hg-drama-api` 为 `active`。


## 2027-01-02 修复普通视频 `/video/play` 返回官方相对 m3u8 导致资源加载失败

- 问题定位：部分普通视频（`videoType=video`）播放时客户端仍会请求 `POST /api/app/video/play`。此前仅改写 `videoType=drama` 的 `policy.source`，普通视频返回官方相对路径 `JHA-4002/tk1/...m3u8`，客户端拼成 `/api/app/vid/m3u8/JHA-4002/...` 后由通用 m3u8 代理原样透传官方播放列表，其中的密钥 URI 指向本地 `/api/app/vid/sec` 但不带本地播放票据，返回 403 `{code:4030}`，表现为「资源加载失败」。
- 修复：`rewriteDramaVideoPlayWrapper` 改为对所有 `/video/play` 成功响应统一解密检查 `policy.source`：仅当来源为相对 m3u8 地址时改写为本地 `v/<videoId>.m3u8`。短剧优先取 `subId/contentId`，普通视频优先取响应内 `videoId`（兼容请求体 `videoId/vid`）；绝对 URL 或其他类型来源保持原样。
- 验证：`node --check server.js` 通过；线上部署后使用测试账号 `2000017` 复测普通视频 `69fdd3d3465d5308cba5b1c9`、`696f7eea4788f348ecfbb9fa`：`/video/play` 返回 `policy.source=v/<id>.m3u8`，m3u8 200、本地密钥 200/16 字节、首分片 200；短剧 `6ad72615da3b840efcdd9aa2` 播放链路同样正常；`hg-drama-api` 为 `active`。

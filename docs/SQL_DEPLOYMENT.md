# 黄果短剧数据库部署与表结构说明

## 1. 数据库与文件

- 数据库类型：MySQL 8.0+（InnoDB，utf8mb4 / utf8mb4_unicode_ci）
- 数据库名：`huangguo_drama`
- 完整建库建表脚本：[`sql/schema.sql`](sql/schema.sql)（共 32 张表）
- 字符集要求：`utf8mb4`，禁止使用 `utf8`，否则中文、表情和媒体标题会乱码
- 金额单位：`money` 字段统一为**分**（例如 600 = 6.00 元）
- 时间字段：统一使用 `DATETIME(3)`，由数据库默认值或业务写入
- 当前说明：线上 `hg-drama-api` 运行时仍以 `state.json` 为权威存储，后台管理直接读写同一进程的 `state.json`，因此后台改完立即生效；本 SQL 是完整业务数据库设计，适合先部署为只读报表库或后续迁移使用。切换到 MySQL 时需要改造持久层，不能只建表就直接切流。

## 2. 部署步骤

### 2.1 安装/确认 MySQL 8.0

以 Ubuntu/Debian 为例：

```bash
sudo apt-get update
sudo apt-get install -y mysql-server
sudo systemctl enable --now mysql
mysql --version
```

确保 MySQL 只监听本机，不对公网开放 3306：

```bash
ss -ltnp | grep 3306
# 期望看到 127.0.0.1:3306，而不是 0.0.0.0:3306 或 *:3306
```

### 2.2 创建业务账号并授权

用 root 登录 MySQL：

```bash
sudo mysql
```

执行以下 SQL（请把密码替换为强密码并妥善保存）：

```sql
CREATE USER IF NOT EXISTS 'hg_drama'@'127.0.0.1' IDENTIFIED BY 'ChangeMe_StrongPwd_2026!';
GRANT SELECT, INSERT, UPDATE, DELETE ON `huangguo_drama`.* TO 'hg_drama'@'127.0.0.1';
FLUSH PRIVILEGES;
```

> 如果后续需要让业务账号自己建表，可临时授予 `CREATE, ALTER, INDEX`；生产建议由 root 执行结构变更，业务账号只保留增删改查权限。后台管理员密码必须使用 bcrypt/argon2 哈希存储，不要明文入库。

### 2.3 导入建库建表脚本

将仓库中的 `sql/schema.sql` 上传到服务器后执行：

```bash
cd /root/huangguoduanju
mysql -u root -p < sql/schema.sql
```

脚本内已包含 `CREATE DATABASE IF NOT EXISTS huangguo_drama` 和 `USE huangguo_drama`，无需手工建库。

### 2.4 验证部署结果

```bash
mysql -u hg_drama -p -h 127.0.0.1 -e "
USE huangguo_drama;
SHOW TABLES;
SELECT COUNT(*) AS table_count
FROM information_schema.tables
WHERE table_schema = 'huangguo_drama';
"
```

期望 `table_count` 为 **32**。再抽查表结构：

```bash
mysql -u hg_drama -p -h 127.0.0.1 -e "USE huangguo_drama; DESC users; DESC orders; DESC wallets;"
```

### 2.5 备份与恢复

```bash
# 备份
mysqldump -u root -p --single-transaction --routines --triggers huangguo_drama > /root/huangguo_drama_$(date +%F).sql

# 恢复
mysql -u root -p huangguo_drama < /root/huangguo_drama_2026-12-31.sql
```

## 3. 数据库表与字段总览


| 表名 | 用途 | 字段（含中文说明） |
|---|---|---|
| `users` | 用户基础资料 | `uid`（用户 UID，主键）、`device_key`（最近登录设备标识（DevID 等））、`name`（昵称）、`portrait`（头像地址）、`mobile`（手机号）、`email`（邮箱）、`gender`（性别）、`region`（地区）、`city`（城市）、`birthday`（生日）、`summary`（个人简介）、`invited_by`（绑定邀请人的邀请码）、`inviter_code`（邀请人码）、`invite_code`（绑定后邀请码）、`my_invite_code`（本人邀请码，唯一）、`invited_at`（绑定邀请时间）、`status`（1正常 0禁用）、`created_at`、`updated_at` |
| `device_accounts` | 设备与账号映射 | `device_key`（设备标识，如 devid:xxxx）、`uid`（对应账号 UID）、`created_at`、`last_login_at` |
| `wallets` | 用户钱包 | `uid`、`amount`（可用金币）、`freeze_amount`（冻结金币）、`income`（累计收益）、`income_pot`（收益池）、`consumption`（累计消费金币）、`money`（现金余额（分））、`take_out`（累计提现（分））、`performance`（业绩）、`vid_income`（视频收益）、`proxy_income`（代理收益）、`proxy_consumption`（代理消费）、`reward_income`（奖励收益）、`ded_income`（扣减收益）、`usdt_amount`（USDT 余额）、`wali_proxy_income`、`nude_chat_income`、`fruit_coin`（果币（与金币同步））、`integral`（积分）、`download_count`（可用下载次数）、`download_remain`（当日剩余下载次数）、`download_day`（下载额度日期）、`download_vip`（下载额度是否 VIP 口径）、`ai_undress_free_times`（AI 免费次数）、`watch_coupons`（观影券数量）、`updated_at` |
| `vip_memberships` | 用户会员信息 | `uid`、`level`（VIP 等级，0 非会员）、`name`（会员名称）、`expire_at`（到期时间）、`product_id`（购买商品 ID）、`all_gold_video_free`（是否全部金币视频免费）、`gold_video_free_limit`（金币视频免费额度）、`updated_at` |
| `presales` | 预售卡状态 | `uid`、`status`（0未购买 1已购卡 2已开启）、`balance_payment`（是否余额支付）、`oid`（预售订单号）、`updated_at` |
| `orders` | 充值/会员/预售订单 | `id`、`order_id`（业务订单号，如 HG.../VIP.../PRESALE.../WD...）、`uid`、`order_type`（recharge充值/vip会员/presale预售/withdraw提现）、`package_id`（套餐或商品 ID）、`package_name`（套餐/商品名称）、`coins`（到账金币数）、`money`（金额（分））、`status`（1成功/处理中 2完成 3失败/拒绝）、`pay_status`（1已支付 0未支付）、`pay_channel`（支付渠道：mock/alipay/wechat/usdt）、`paid_at`（支付时间）、`remark`、`created_at`、`updated_at` |
| `transactions` | 用户资金流水 | `id`、`uid`、`type`（recharge/watch/checkin/reward/withdraw/admin_adjust等）、`order_id`（关联订单号）、`video_id`（关联视频 ID）、`title`（流水说明）、`coins`（金币变动，正加负减）、`integral`（积分变动）、`money`（金额变动（分））、`meta`（额外字段）、`created_at` |
| `video_unlocks` | 金币解锁视频记录 | `uid`、`video_id`、`price_coins`（解锁消耗金币）、`unlocked_at` |
| `drama_unlocks` | 短剧/动漫内容解锁记录 | `uid`、`content_id`、`title`、`price_coins`、`unlocked_at` |
| `likes` | 点赞记录 | `uid`、`target_type`（video/post/comment/media）、`target_id`、`created_at` |
| `collects` | 收藏记录 | `uid`、`target_type`、`target_id`、`created_at` |
| `follows` | 用户关注关系 | `uid`（关注者）、`follow_uid`（被关注者）、`created_at` |
| `media_bookshelf` | 动漫/媒体书架 | `uid`、`media_id`、`title`、`cover`、`media_type`、`show_type`、`tag_id`、`raw_json`（原始媒体对象）、`created_at` |
| `media_buys` | 已购动漫/媒体 | `uid`、`media_id`、`title`、`cover`、`price_coins`、`order_id`、`raw_json`、`created_at` |
| `checkins` | 用户签到汇总 | `uid`、`last_date`（最近签到日期）、`streak`（连续天数）、`total`（累计天数）、`vip_claim_date`（VIP 签到奖励领取日期）、`dates_json`（签到日期列表）、`updated_at` |
| `checkin_records` | 签到明细 | `id`、`uid`、`checkin_date`、`reward_type`（1积分 2金币）、`reward_count`、`created_at` |
| `user_tasks` | 用户任务进度 | `uid`、`task_id`、`period_key`（daily 用 YYYY-MM-DD，once 用 once）、`progress`（完成次数）、`claimed`（是否已领取）、`updated_at` |
| `integral_records` | 积分变动记录 | `id`、`uid`、`type`（income/exchange等）、`title`、`content`、`integral`（积分变动）、`amount`、`price`、`kind`、`product_id`、`created_at` |
| `exchange_records` | 兑换码使用记录 | `id`、`uid`、`code`、`title`、`type`（coins/integral/vip/drama_card）、`amount`、`days`、`status`、`created_at`、`used_at` |
| `redeem_codes` | 兑换码配置 | `code`、`type`（coins/integral/vip/drama_card）、`amount`（金币/积分数量）、`days`（VIP/短剧卡天数）、`title`、`description`、`used_by`（当前单次使用人 UID）、`used_at`、`expire_at`、`disabled`（1停用）、`created_at`、`updated_at` |
| `coupons` | 用户优惠券 | `id`、`uid`、`type`、`title`、`amount`、`status`、`expire_at`、`meta`、`created_at` |
| `withdrawals` | 提现申请 | `id`（提现单号 WD...）、`order_id`、`uid`、`amount`（提现金额）、`money`（金额（分））、`coins`、`account`（收款账号/地址）、`status`（1处理中 2已完成 3已拒绝）、`status_text`、`processed_by`（审核管理员）、`processed_at`、`created_at`、`updated_at` |
| `feedback` | 意见反馈 | `id`、`uid`、`content`、`contact`、`type`、`images`、`status`（1待处理 2已处理 3已忽略）、`created_at`、`updated_at` |
| `social_posts` | 社区帖子 | `id`、`uid`、`title`、`content`、`video_id`、`images`、`like_count`、`comment_count`、`status`（1正常 0隐藏/删除）、`raw_json`、`created_at`、`updated_at` |
| `social_comments` | 社区评论 | `id`、`content_id`（帖子/内容 ID）、`parent_id`（父评论 ID）、`uid`、`name`、`content`、`quote_type`、`quote_img`、`quote_title`、`like_count`、`status`、`created_at`、`updated_at` |
| `download_records` | 内容下载记录 | `id`、`uid`、`content_id`、`title`、`url`、`created_at` |
| `migrations` | 账号迁移状态 | `uid`、`status`（none/verified/done）、`verified`、`code`、`confirmed_at`、`cancelled_at`、`updated_at` |
| `payment_guide_impressions` | 支付引导曝光记录 | `id`、`uid`、`scene`、`meta`、`created_at` |
| `admin_users` | 后台管理员 | `id`、`username`、`password_hash`（bcrypt/argon2 哈希，禁止明文）、`role`（admin/operator/viewer）、`status`（1启用 0禁用）、`last_login_at`、`last_login_ip`、`created_at`、`updated_at` |
| `admin_audit_logs` | 后台操作审计 | `id`、`admin_username`、`action`（如 user.setVip/user.adjustWallet/redeemCode.save）、`target`（操作对象，如 UID/兑换码/订单号）、`detail`（变更明细）、`ip`、`created_at` |
| `local_media` | 本地测试内容与上传记录 | `id`、`title`、`media_type`（video/image/other）、`file_path`、`source_url`、`status`、`created_at`、`updated_at` |
| `app_settings` | 系统配置 | `config_key`、`config_value`、`remark`、`updated_at` |


## 4. state.json 与 MySQL 表对应关系

| state.json 字段 | MySQL 表 | 说明 |
|---|---|---|
| `users[uid]` 基础资料 | `users`、`wallets`、`vip_memberships`、`presales` | 用户资料、钱包、会员、预售拆表 |
| `users[uid].orders` | `orders` | 每笔订单一行 |
| `users[uid].transactions` | `transactions` | 金币/积分/金额流水 |
| `users[uid].unlocks` / `dramaUnlocks` | `video_unlocks` / `drama_unlocks` | 视频、短剧解锁记录 |
| `users[uid].likes` / `collects` / `follows` | `likes` / `collects` / `follows` | 社区关系 |
| `users[uid].mediaBookshelf` / `mediaBuys` | `media_bookshelf` / `media_buys` | 动漫书架与已购 |
| `users[uid].checkin` / `taskState` | `checkins` / `checkin_records` / `user_tasks` | 签到与任务 |
| `users[uid].integralRecords` / `exchangeRecords` | `integral_records` / `exchange_records` | 积分与兑换记录 |
| `users[uid].coupons` / `withdrawals` | `coupons` / `withdrawals` | 优惠券、提现审核 |
| `users[uid].feedback` / `appState.feedback` | `feedback` | 意见反馈 |
| `users[uid].migration` | `migrations` | 账号迁移状态 |
| `users[uid].downloadRecords` | `download_records` | 下载记录 |
| `users[uid].paymentGuideImpressions` | `payment_guide_impressions` | 支付引导曝光 |
| `appState.deviceAccounts` | `device_accounts` | 设备登录映射（多账号隔离依赖） |
| `appState.socialPosts` / `socialComments` | `social_posts` / `social_comments` | 社区帖子、评论 |
| `appState.redeemCodes` | `redeem_codes` | 兑换码配置与使用状态 |
| `appState.adminAuditLogs` | `admin_audit_logs` | 后台操作审计 |
| `HOME_VIDEOS` / `media/uploads` | `local_media` | 本地测试视频与上传素材 |

## 5. 后续接入 MySQL 的建议顺序

1. 先部署 `huangguo_drama` 库并保留当前 `state.json` 运行，不影响线上已有功能。
2. 写一次性迁移脚本，把 `state.json` 的 users/wallets/vip/orders/transactions/社区等数据导入对应表，并校验总数与余额。
3. 给 `server.js` 增加 MySQL 连接池配置（建议环境变量：`HG_MYSQL_HOST=127.0.0.1`、`HG_MYSQL_PORT=3306`、`HG_MYSQL_USER=hg_drama`、`HG_MYSQL_PASSWORD=***`、`HG_MYSQL_DATABASE=huangguo_drama`）。
4. 按模块逐步切读写：先只写报表/日志，再切订单、钱包等核心表，保留 `state.json` 双写与回滚开关。
5. 数据库账号只授权 `huangguo_drama`，不要使用 root；定期备份并监控连接数与慢查询。

## 6. 常见问题

- **导入报 `Unknown database`**：请直接执行 `mysql -u root -p < sql/schema.sql`，脚本会自动创建数据库。
- **中文乱码**：确认客户端和表都是 `utf8mb4`，连接串加 `charset=utf8mb4`。
- **字段 `money` 是 600 不是 6 元**：统一按分存储，展示时除以 100。
- **后台改的数据在哪**：当前后台管理改的是 `state.json`（服务 StateDirectory 下），不是 MySQL；后台审计记录也在 `state.json` 的 `adminAuditLogs` 中，后续迁移时可导入 `admin_audit_logs`。
- **不要提交 `official_token.txt`**：官方 token 属于敏感凭据，只放在服务器服务目录，不入 Git、不入数据库。

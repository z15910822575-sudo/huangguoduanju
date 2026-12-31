-- 黄果短剧自建服务 MySQL 8.0 数据库结构
-- 使用方法：mysql -u root -p < sql/schema.sql
-- 说明：当前线上服务运行时仍以 state.json 为权威数据源；本 SQL 为完整业务库设计，
--      用于数据库部署、只读报表、后台管理持久化或后续从 state.json 迁移。
-- 金额单位：money 字段统一为“分”；金币/积分为整数；时间统一 DATETIME(3)。

CREATE DATABASE IF NOT EXISTS `huangguo_drama`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `huangguo_drama`;

SET NAMES utf8mb4;

-- 1. 用户主表（对应 state.users[uid] 的基础资料与邀请字段）
CREATE TABLE IF NOT EXISTS `users` (
  `uid` BIGINT UNSIGNED NOT NULL COMMENT '用户 UID，主键',
  `device_key` VARCHAR(160) DEFAULT NULL COMMENT '最近登录设备标识（DevID 等）',
  `name` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '昵称',
  `portrait` VARCHAR(512) NOT NULL DEFAULT '' COMMENT '头像地址',
  `mobile` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '手机号',
  `email` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '邮箱',
  `gender` VARCHAR(8) NOT NULL DEFAULT '' COMMENT '性别',
  `region` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '地区',
  `city` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '城市',
  `birthday` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '生日',
  `summary` VARCHAR(500) NOT NULL DEFAULT '' COMMENT '个人简介',
  `invited_by` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '绑定邀请人的邀请码',
  `inviter_code` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '邀请人码',
  `invite_code` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '绑定后邀请码',
  `my_invite_code` VARCHAR(64) DEFAULT NULL COMMENT '本人邀请码，唯一',
  `invited_at` DATETIME(3) DEFAULT NULL COMMENT '绑定邀请时间',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1正常 0禁用',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`),
  UNIQUE KEY `uk_my_invite_code` (`my_invite_code`),
  KEY `idx_mobile` (`mobile`),
  KEY `idx_invited_by` (`invited_by`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户基础资料';

-- 2. 设备与账号映射（对应 appState.deviceAccounts）
CREATE TABLE IF NOT EXISTS `device_accounts` (
  `device_key` VARCHAR(160) NOT NULL COMMENT '设备标识，如 devid:xxxx',
  `uid` BIGINT UNSIGNED NOT NULL COMMENT '对应账号 UID',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `last_login_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`device_key`),
  KEY `idx_uid` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='设备与账号映射';

-- 3. 钱包表（对应 state.users[uid].wallet）
CREATE TABLE IF NOT EXISTS `wallets` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `amount` BIGINT NOT NULL DEFAULT 0 COMMENT '可用金币',
  `freeze_amount` BIGINT NOT NULL DEFAULT 0 COMMENT '冻结金币',
  `income` BIGINT NOT NULL DEFAULT 0 COMMENT '累计收益',
  `income_pot` BIGINT NOT NULL DEFAULT 0 COMMENT '收益池',
  `consumption` BIGINT NOT NULL DEFAULT 0 COMMENT '累计消费金币',
  `money` BIGINT NOT NULL DEFAULT 0 COMMENT '现金余额（分）',
  `take_out` BIGINT NOT NULL DEFAULT 0 COMMENT '累计提现（分）',
  `performance` BIGINT NOT NULL DEFAULT 0 COMMENT '业绩',
  `vid_income` BIGINT NOT NULL DEFAULT 0 COMMENT '视频收益',
  `proxy_income` BIGINT NOT NULL DEFAULT 0 COMMENT '代理收益',
  `proxy_consumption` BIGINT NOT NULL DEFAULT 0 COMMENT '代理消费',
  `reward_income` DECIMAL(18,2) NOT NULL DEFAULT 0 COMMENT '奖励收益',
  `ded_income` DECIMAL(18,2) NOT NULL DEFAULT 0 COMMENT '扣减收益',
  `usdt_amount` DECIMAL(18,6) NOT NULL DEFAULT 0 COMMENT 'USDT 余额',
  `wali_proxy_income` BIGINT NOT NULL DEFAULT 0,
  `nude_chat_income` DECIMAL(18,2) NOT NULL DEFAULT 0,
  `fruit_coin` BIGINT NOT NULL DEFAULT 0 COMMENT '果币（与金币同步）',
  `integral` BIGINT NOT NULL DEFAULT 0 COMMENT '积分',
  `download_count` INT NOT NULL DEFAULT 0 COMMENT '可用下载次数',
  `download_remain` INT NOT NULL DEFAULT 0 COMMENT '当日剩余下载次数',
  `download_day` DATE DEFAULT NULL COMMENT '下载额度日期',
  `download_vip` TINYINT NOT NULL DEFAULT 0 COMMENT '下载额度是否 VIP 口径',
  `ai_undress_free_times` INT NOT NULL DEFAULT 0 COMMENT 'AI 免费次数',
  `watch_coupons` INT NOT NULL DEFAULT 0 COMMENT '观影券数量',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`),
  KEY `idx_updated_at` (`updated_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户钱包';

-- 4. 会员表（对应 state.users[uid].vip）
CREATE TABLE IF NOT EXISTS `vip_memberships` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `level` INT NOT NULL DEFAULT 0 COMMENT 'VIP 等级，0 非会员',
  `name` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '会员名称',
  `expire_at` DATETIME(3) DEFAULT NULL COMMENT '到期时间',
  `product_id` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '购买商品 ID',
  `all_gold_video_free` TINYINT NOT NULL DEFAULT 0 COMMENT '是否全部金币视频免费',
  `gold_video_free_limit` BIGINT NOT NULL DEFAULT 0 COMMENT '金币视频免费额度',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`),
  KEY `idx_expire_at` (`expire_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户会员信息';

-- 5. 预售卡表（对应 state.users[uid].presale）
CREATE TABLE IF NOT EXISTS `presales` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `status` TINYINT NOT NULL DEFAULT 0 COMMENT '0未购买 1已购卡 2已开启',
  `balance_payment` TINYINT NOT NULL DEFAULT 0 COMMENT '是否余额支付',
  `oid` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '预售订单号',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='预售卡状态';

-- 6. 订单表（对应 state.users[uid].orders，及 VIP/预售/提现订单）
CREATE TABLE IF NOT EXISTS `orders` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id` VARCHAR(64) NOT NULL COMMENT '业务订单号，如 HG.../VIP.../PRESALE.../WD...',
  `uid` BIGINT UNSIGNED NOT NULL,
  `order_type` VARCHAR(24) NOT NULL DEFAULT 'recharge' COMMENT 'recharge充值/vip会员/presale预售/withdraw提现',
  `package_id` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '套餐或商品 ID',
  `package_name` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '套餐/商品名称',
  `coins` BIGINT NOT NULL DEFAULT 0 COMMENT '到账金币数',
  `money` BIGINT NOT NULL DEFAULT 0 COMMENT '金额（分）',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1成功/处理中 2完成 3失败/拒绝',
  `pay_status` TINYINT NOT NULL DEFAULT 1 COMMENT '1已支付 0未支付',
  `pay_channel` VARCHAR(32) NOT NULL DEFAULT '' COMMENT '支付渠道：mock/alipay/wechat/usdt',
  `paid_at` DATETIME(3) DEFAULT NULL COMMENT '支付时间',
  `remark` VARCHAR(255) NOT NULL DEFAULT '',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_id` (`order_id`),
  KEY `idx_uid_created` (`uid`, `created_at`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='充值/会员/预售订单';

-- 7. 资金流水表（对应 state.users[uid].transactions）
CREATE TABLE IF NOT EXISTS `transactions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uid` BIGINT UNSIGNED NOT NULL,
  `type` VARCHAR(32) NOT NULL COMMENT 'recharge/watch/checkin/reward/withdraw/admin_adjust等',
  `order_id` VARCHAR(64) DEFAULT NULL COMMENT '关联订单号',
  `video_id` VARCHAR(64) DEFAULT NULL COMMENT '关联视频 ID',
  `title` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '流水说明',
  `coins` BIGINT NOT NULL DEFAULT 0 COMMENT '金币变动，正加负减',
  `integral` BIGINT NOT NULL DEFAULT 0 COMMENT '积分变动',
  `money` BIGINT NOT NULL DEFAULT 0 COMMENT '金额变动（分）',
  `meta` JSON DEFAULT NULL COMMENT '额外字段',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`),
  KEY `idx_type_created` (`type`, `created_at`),
  KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户资金流水';

-- 8. 视频解锁表（对应 state.users[uid].unlocks）
CREATE TABLE IF NOT EXISTS `video_unlocks` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `video_id` VARCHAR(64) NOT NULL,
  `price_coins` INT NOT NULL DEFAULT 0 COMMENT '解锁消耗金币',
  `unlocked_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `video_id`),
  KEY `idx_video_id` (`video_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='金币解锁视频记录';

-- 9. 短剧/内容解锁表（对应 state.users[uid].dramaUnlocks）
CREATE TABLE IF NOT EXISTS `drama_unlocks` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `content_id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `price_coins` INT NOT NULL DEFAULT 0,
  `unlocked_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `content_id`),
  KEY `idx_content_id` (`content_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='短剧/动漫内容解锁记录';

-- 10. 点赞关系（对应 user.likes）
CREATE TABLE IF NOT EXISTS `likes` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `target_type` VARCHAR(16) NOT NULL DEFAULT 'video' COMMENT 'video/post/comment/media',
  `target_id` VARCHAR(64) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `target_type`, `target_id`),
  KEY `idx_target` (`target_type`, `target_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='点赞记录';

-- 11. 收藏关系（对应 user.collects）
CREATE TABLE IF NOT EXISTS `collects` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `target_type` VARCHAR(16) NOT NULL DEFAULT 'video',
  `target_id` VARCHAR(64) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `target_type`, `target_id`),
  KEY `idx_target` (`target_type`, `target_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='收藏记录';

-- 12. 关注关系（对应 user.follows）
CREATE TABLE IF NOT EXISTS `follows` (
  `uid` BIGINT UNSIGNED NOT NULL COMMENT '关注者',
  `follow_uid` BIGINT UNSIGNED NOT NULL COMMENT '被关注者',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `follow_uid`),
  KEY `idx_follow_uid` (`follow_uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户关注关系';

-- 13. 动漫/媒体书架（对应 user.mediaBookshelf）
CREATE TABLE IF NOT EXISTS `media_bookshelf` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `media_id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `cover` VARCHAR(512) NOT NULL DEFAULT '',
  `media_type` VARCHAR(32) DEFAULT NULL,
  `show_type` VARCHAR(32) DEFAULT NULL,
  `tag_id` VARCHAR(64) DEFAULT NULL,
  `raw_json` JSON DEFAULT NULL COMMENT '原始媒体对象',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `media_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='动漫/媒体书架';

-- 14. 已购媒体（对应 user.mediaBuys）
CREATE TABLE IF NOT EXISTS `media_buys` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `media_id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `cover` VARCHAR(512) NOT NULL DEFAULT '',
  `price_coins` INT NOT NULL DEFAULT 0,
  `order_id` VARCHAR(64) NOT NULL DEFAULT '',
  `raw_json` JSON DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `media_id`),
  KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='已购动漫/媒体';

-- 15. 签到汇总（对应 user.checkin）
CREATE TABLE IF NOT EXISTS `checkins` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `last_date` DATE DEFAULT NULL COMMENT '最近签到日期',
  `streak` INT NOT NULL DEFAULT 0 COMMENT '连续天数',
  `total` INT NOT NULL DEFAULT 0 COMMENT '累计天数',
  `vip_claim_date` DATE DEFAULT NULL COMMENT 'VIP 签到奖励领取日期',
  `dates_json` JSON DEFAULT NULL COMMENT '签到日期列表',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户签到汇总';

-- 16. 签到明细
CREATE TABLE IF NOT EXISTS `checkin_records` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uid` BIGINT UNSIGNED NOT NULL,
  `checkin_date` DATE NOT NULL,
  `reward_type` TINYINT NOT NULL DEFAULT 0 COMMENT '1积分 2金币',
  `reward_count` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_uid_date` (`uid`, `checkin_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='签到明细';

-- 17. 用户任务状态（对应 user.taskState.daily/once）
CREATE TABLE IF NOT EXISTS `user_tasks` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `task_id` VARCHAR(64) NOT NULL,
  `period_key` VARCHAR(16) NOT NULL COMMENT 'daily 用 YYYY-MM-DD，once 用 once',
  `progress` INT NOT NULL DEFAULT 0 COMMENT '完成次数',
  `claimed` TINYINT NOT NULL DEFAULT 0 COMMENT '是否已领取',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`, `task_id`, `period_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户任务进度';

-- 18. 积分记录（对应 user.integralRecords）
CREATE TABLE IF NOT EXISTS `integral_records` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `type` VARCHAR(24) NOT NULL DEFAULT 'income' COMMENT 'income/exchange等',
  `title` VARCHAR(128) NOT NULL DEFAULT '',
  `content` VARCHAR(255) NOT NULL DEFAULT '',
  `integral` INT NOT NULL DEFAULT 0 COMMENT '积分变动',
  `amount` INT NOT NULL DEFAULT 0,
  `price` INT NOT NULL DEFAULT 0,
  `kind` VARCHAR(32) NOT NULL DEFAULT '',
  `product_id` VARCHAR(64) NOT NULL DEFAULT '',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='积分变动记录';

-- 19. 兑换记录（对应 user.exchangeRecords）
CREATE TABLE IF NOT EXISTS `exchange_records` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `code` VARCHAR(32) NOT NULL DEFAULT '',
  `title` VARCHAR(128) NOT NULL DEFAULT '',
  `type` VARCHAR(16) NOT NULL DEFAULT '' COMMENT 'coins/integral/vip/drama_card',
  `amount` BIGINT NOT NULL DEFAULT 0,
  `days` INT NOT NULL DEFAULT 0,
  `status` TINYINT NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `used_at` DATETIME(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`),
  KEY `idx_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='兑换码使用记录';

-- 20. 兑换码配置（对应 appState.redeemCodes）
CREATE TABLE IF NOT EXISTS `redeem_codes` (
  `code` VARCHAR(32) NOT NULL,
  `type` VARCHAR(16) NOT NULL COMMENT 'coins/integral/vip/drama_card',
  `amount` BIGINT NOT NULL DEFAULT 0 COMMENT '金币/积分数量',
  `days` INT NOT NULL DEFAULT 0 COMMENT 'VIP/短剧卡天数',
  `title` VARCHAR(64) NOT NULL DEFAULT '',
  `description` VARCHAR(128) NOT NULL DEFAULT '',
  `used_by` BIGINT UNSIGNED DEFAULT NULL COMMENT '当前单次使用人 UID',
  `used_at` DATETIME(3) DEFAULT NULL,
  `expire_at` DATETIME(3) DEFAULT NULL,
  `disabled` TINYINT NOT NULL DEFAULT 0 COMMENT '1停用',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`code`),
  KEY `idx_type` (`type`),
  KEY `idx_used_by` (`used_by`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='兑换码配置';

-- 21. 优惠券/观影券（对应 user.coupons、user.watchCoupons）
CREATE TABLE IF NOT EXISTS `coupons` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `type` VARCHAR(32) NOT NULL DEFAULT '',
  `title` VARCHAR(128) NOT NULL DEFAULT '',
  `amount` BIGINT NOT NULL DEFAULT 0,
  `status` TINYINT NOT NULL DEFAULT 1,
  `expire_at` DATETIME(3) DEFAULT NULL,
  `meta` JSON DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户优惠券';

-- 22. 提现申请（对应 user.withdrawals）
CREATE TABLE IF NOT EXISTS `withdrawals` (
  `id` VARCHAR(64) NOT NULL COMMENT '提现单号 WD...',
  `order_id` VARCHAR(64) NOT NULL DEFAULT '',
  `uid` BIGINT UNSIGNED NOT NULL,
  `amount` BIGINT NOT NULL DEFAULT 0 COMMENT '提现金额',
  `money` BIGINT NOT NULL DEFAULT 0 COMMENT '金额（分）',
  `coins` BIGINT NOT NULL DEFAULT 0,
  `account` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '收款账号/地址',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1处理中 2已完成 3已拒绝',
  `status_text` VARCHAR(32) NOT NULL DEFAULT '处理中',
  `processed_by` VARCHAR(64) DEFAULT NULL COMMENT '审核管理员',
  `processed_at` DATETIME(3) DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='提现申请';

-- 23. 意见反馈（对应 appState.feedback 与 user.feedback）
CREATE TABLE IF NOT EXISTS `feedback` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `content` TEXT NOT NULL,
  `contact` VARCHAR(128) NOT NULL DEFAULT '',
  `type` TINYINT NOT NULL DEFAULT 0,
  `images` JSON DEFAULT NULL,
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1待处理 2已处理 3已忽略',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid` (`uid`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='意见反馈';

-- 24. 社区帖子（对应 appState.socialPosts）
CREATE TABLE IF NOT EXISTS `social_posts` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `content` TEXT,
  `video_id` VARCHAR(64) NOT NULL DEFAULT '',
  `images` JSON DEFAULT NULL,
  `like_count` INT NOT NULL DEFAULT 0,
  `comment_count` INT NOT NULL DEFAULT 0,
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1正常 0隐藏/删除',
  `raw_json` JSON DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区帖子';

-- 25. 社区评论（对应 appState.socialComments）
CREATE TABLE IF NOT EXISTS `social_comments` (
  `id` VARCHAR(64) NOT NULL,
  `content_id` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '帖子/内容 ID',
  `parent_id` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '父评论 ID',
  `uid` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(64) NOT NULL DEFAULT '',
  `content` TEXT NOT NULL,
  `quote_type` TINYINT NOT NULL DEFAULT 0,
  `quote_img` VARCHAR(512) NOT NULL DEFAULT '',
  `quote_title` VARCHAR(255) NOT NULL DEFAULT '',
  `like_count` INT NOT NULL DEFAULT 0,
  `status` TINYINT NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_content_id` (`content_id`),
  KEY `idx_uid` (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区评论';

-- 26. 下载记录（对应 user.downloadRecords）
CREATE TABLE IF NOT EXISTS `download_records` (
  `id` VARCHAR(64) NOT NULL,
  `uid` BIGINT UNSIGNED NOT NULL,
  `content_id` VARCHAR(64) NOT NULL DEFAULT '',
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `url` VARCHAR(512) NOT NULL DEFAULT '',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='内容下载记录';

-- 27. 账号迁移状态（对应 user.migration）
CREATE TABLE IF NOT EXISTS `migrations` (
  `uid` BIGINT UNSIGNED NOT NULL,
  `status` VARCHAR(16) NOT NULL DEFAULT 'none' COMMENT 'none/verified/done',
  `verified` TINYINT NOT NULL DEFAULT 0,
  `code` VARCHAR(64) NOT NULL DEFAULT '',
  `confirmed_at` DATETIME(3) DEFAULT NULL,
  `cancelled_at` DATETIME(3) DEFAULT NULL,
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`uid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='账号迁移状态';

-- 28. 支付引导曝光（对应 user.paymentGuideImpressions）
CREATE TABLE IF NOT EXISTS `payment_guide_impressions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uid` BIGINT UNSIGNED NOT NULL,
  `scene` VARCHAR(64) NOT NULL DEFAULT '',
  `meta` JSON DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_uid_created` (`uid`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='支付引导曝光记录';

-- 29. 后台管理员账号
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(64) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL COMMENT 'bcrypt/argon2 哈希，禁止明文',
  `role` VARCHAR(32) NOT NULL DEFAULT 'admin' COMMENT 'admin/operator/viewer',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1启用 0禁用',
  `last_login_at` DATETIME(3) DEFAULT NULL,
  `last_login_ip` VARCHAR(64) DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='后台管理员';

-- 30. 后台操作审计（对应 appState.adminAuditLogs）
CREATE TABLE IF NOT EXISTS `admin_audit_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `admin_username` VARCHAR(64) NOT NULL,
  `action` VARCHAR(64) NOT NULL COMMENT '如 user.setVip/user.adjustWallet/redeemCode.save',
  `target` VARCHAR(128) NOT NULL DEFAULT '' COMMENT '操作对象，如 UID/兑换码/订单号',
  `detail` JSON DEFAULT NULL COMMENT '变更明细',
  `ip` VARCHAR(64) DEFAULT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `idx_admin_created` (`admin_username`, `created_at`),
  KEY `idx_target` (`target`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='后台操作审计';

-- 31. 本地测试视频/上传素材（对应 HOME_VIDEOS、media/uploads）
CREATE TABLE IF NOT EXISTS `local_media` (
  `id` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL DEFAULT '',
  `media_type` VARCHAR(16) NOT NULL DEFAULT 'video' COMMENT 'video/image/other',
  `file_path` VARCHAR(512) NOT NULL DEFAULT '',
  `source_url` VARCHAR(512) NOT NULL DEFAULT '',
  `status` TINYINT NOT NULL DEFAULT 1,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='本地测试内容与上传记录';

-- 32. 系统配置（动态配置、公告、开关等）
CREATE TABLE IF NOT EXISTS `app_settings` (
  `config_key` VARCHAR(64) NOT NULL,
  `config_value` JSON NOT NULL,
  `remark` VARCHAR(255) NOT NULL DEFAULT '',
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`config_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置';

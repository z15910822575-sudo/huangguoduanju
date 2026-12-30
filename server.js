'use strict';

const http = require('node:http');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const serviceName = 'hg-drama-api';
const ENCRYPT_KEY = Buffer.from('65dc07d1b7915c6b2937432b091837a7', 'utf8');
const LOGIN_PROFILE_BASE = {"age":0,"collectionCount":0,"isVip":false,"promoteURL":"","inviterCode":"","city":"-","buyVidCount":0,"webToken":"","loginType":0,"appStoreCode":"","videoDiscountExpiration":"0001-01-01T00:00:00Z","newGoldVideoCoupon":null,"happinessPlazaCount":0,"totalInvite":0,"isFollow":false,"isPopUps":false,"whoringCard":{"hasWhoringCard":false,"detailInfo":[]},"adverAbTestShowType":30,"imEnabled":false,"imToken":"","imUserId":0,"dynamicConfigDomain":"","domainsQueryUrl":"","socketURL":"","id":"","uid":0,"devID":"","devType":"","devToken":"","registerIP":"","mobile":"","gender":"","name":"","portrait":"","summary":"","region":"","birthday":"","vipName":"","vipLevel":0,"hasLocked":false,"lockReason":"","lockAt":"0001-01-01T08:05:43+08:05","hasBanned":false,"forbidUpload":false,"token":"","watchCount":1,"appLock":"","trueScore":0,"ver":"2.0.2","lastVer":"2.0.2","sysType":"android","lastVisitAt":"2026-12-30T09:17:12.994+08:00","lastSysType":"android","vipExpireDate":"1970-01-01T08:00:00+08:00","coinMouthExpireDate":"0001-01-01T08:05:43+08:05","createdAt":"2026-12-30T09:17:12.019+08:00","updatedAt":"2026-12-30T17:26:13.321+08:00","mobileBindAt":null,"mobileUnBindAt":null,"isDAgent":false,"promotionCode":"","districtCode":"","promSeqe":"","isDirect":true,"DiscBindAt":"2026-12-30T09:17:12.019+08:00","superUser":false,"superUserExpire":"0001-01-01T08:05:43+08:05","merchantUser":0,"merchantUserExpire":"0001-01-01T08:05:43+08:05","activeValue":0,"officialCert":false,"taxLevel":0,"loginDays":1,"rewarded":"0","snapVip":false,"hasWhoringCard":false,"autoFollow":false,"hasEnteredGame":false,"louFengUnlockTimes":0,"goldVideoFreeExpire":"0001-01-01T08:05:43+08:05","weeklyActiveValue":0,"bankActName":"","originalSort":0,"puc":"","videoDeduction":3,"videoDeductionPayCount":0,"videoDeductionCount":0,"hasFirstChargeWaLi":false,"hasFirstChargeVID":false,"merchantAccount":"","payVidDiscount":0,"videoFreeExpiration":null,"passWord":"","email":"","emailCheckedAt":null,"account":"","accountBindAt":null,"userType":0,"loufengBookDiscountExpiration":"0001-01-01T08:05:43+08:05","totalWorks":0,"vidUploadCount":0,"coverUploadCount":0,"aiUndressCount":0,"awards":null,"awardsExpire":null,"follows":0,"fans":0,"upTag":"","likeCount":0,"chatPrice":0,"isAdvertiser":false,"allGoldVideoFree":false,"bannedTime":"0001-01-01T08:05:43+08:05","aiMateUid":"","broadcastExpire":"0001-01-01T00:00:00Z","dramaExpire":"0001-01-01T00:00:00Z","goldVideoFreeLimit":0,"sendMsgPrice":1,"isRegister":false,"tid":"","hasPrivateZone":false,"oriVer":"2.0.2","adGroup":"A","showProxy":true,"level":0,"current":0,"limit":0,"isUpgrade":false,"legacyMigrationEntryEnabled":false};

const DOMAIN_CONFIG = {"ssp":false,"ads":{"adsInfoList":[],"announList":null},"sourceList":[{"id":"5e0b4bff02cfa8c2aaffbf4f","domain":[{"weight":50,"url":"https://mkkhsja.kuqawj.cn","desc":"线路1","status":0},{"weight":50,"url":"https://j7u7g.com","desc":"海外专线","status":0},{"weight":50,"url":"https://sgdhsja.kuqawj.cn","desc":"江苏河南","status":0}],"isActive":true,"type":"VID"},{"id":"5db9b97c90b3d9aa37a9f2dd","domain":[{"weight":10,"url":"https://zzxcvb.kuqawj.cn","desc":"","status":0}],"isActive":true,"type":"IMAGE"}],"domain":[],"systemConfigList":[],"totalWatch":3,"louFengH5":"","dataBuriedPoint":"","ver":null,"jgArea":[],"randomBanner":"1+5","adsTimeLongVideo":15,"hlH5":"","luckyDrawIcon":"","luckyDrawH5":"","aiUndressPrice":200,"aiImageToVideoPrice":200,"aiTextToImagePrice":200,"aiTextToNovelPrice":500,"sendMsgPrice":1,"advanceStatus":{"activityStatus":false,"activityPopUp":false,"gameActivityPopUp":false,"gameActivityStatus":false,"balancePayment":false,"balanceAmount":100,"status":0,"startTime":"2026-11-06T00:00:00+08:00","endTime":"2027-03-31T00:00:00+08:00","oid":"","privilegeLimit":{"hasLimit":false,"limit":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"remain":{"todayCoinVideoCount":0,"todayLuckyDrawCount":0,"todayAiUndressCount":0,"todayDownloadCount":0}}},"aiBubble":[],"aiCharacterImg":"","broadcast":false,"storeIsOpen":false,"backgroundTheme":0,"advancePage":{"pageBackground":"","pageVidBackground":"","buttonBackground":"","buttonWaitBackground":"","buttonProcBackground":"","enterBgWait":"","enterBgProc":"","popBgWait":"","popBgProc":"","banner":"","bannerWait":"","bannerProc":""},"hotSearchTerms":[],"searchHintWord":[],"festivalUi":"默认","bannerJump":{"3":{"id":"6a4dd0e60bf33b7b0b21c23c","position":3,"banner":"","title":"","url":"","startAt":"2026-10-20T00:00:00+08:00","endAt":"2027-10-31T00:00:00+08:00","countdownType":0}},"bannerJumpList":[],"aiGirlFriend":true,"aiUndress":false,"aiImageChangeFace":false,"aiVideoChangeFace":false,"darkWebVipName":"","darkWebVipId":"6ad58d111dbcafb56f50c476","privateZoneVipName":"","privateZoneVipId":"6812f587abf672f142d9b684","recommendVipIds":[],"shortDramaCardId":"6adbea03335bba5555380919","dramaChannelConfig":{"bottomTabTitle":"","defaultTab":"ai_drama","adEnabled":false,"tabs":[]},"showShortDramaBubble":false,"shortDramaEntryPopupEnabled":false,"defaultEntryPage":"home","defaultEntryAudience":"all_users","newbieSaleTime":3,"qmdlUrl":"","aiMateH5":"","personalCenterBackground":"","video1":"","video2":"","returnSaleVipIds":[],"oldReturnSaleTime":3,"reportUrl":"","reportSdkConfig":"","freeMark":false,"vipMark":false,"coinMark":false,"aiSwitchConf":[],"signIcon":"","darkWebEnable":false,"darkWebImg":"","darkWebIcon":"","darkWebIconName":"","paymentStatusPopup":"new_unpay","paymentStatusPopupConfig":{"homepage":"","homepageFlot":"","playPage":"","meTab":"","vipCard":"6adbea03335bba5555380919","lastDiscountTime":"2026-12-31T09:17:12.019+08:00"},"paymentGuide":{"enabled":false,"segment":"NEW_NEVER_PAID","scenes":{"DISCOUNT_COUNTDOWN":{"enabled":false,"show":false},"HOME_NEW_USER_FREE_TRIAL":{"enabled":false,"show":false,"totalWatchCount":3},"HOME_OLD_USER":{"enabled":false,"show":false},"VIDEO_BACK":{"enabled":false,"show":false},"VIDEO_PREVIEW_END":{"enabled":false,"show":false},"VIP_CENTER":{"enabled":false,"show":false},"VIP_CONTENT_UPDATE":{"enabled":false}}}};
const MODULES_LIST = {"homePage":[],"community":[],"deepWeb":[],"novel":[],"pics":[],"nakedChat":null,"shortPage":null,"aiPlaza":null,"dramaPage":[]};

const HOME_VIDEOS = [{"id":"local-video-1","newsType":"SP","title":"测试短剧 第1集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/full.m3u8","h265Url":"","previewURL":"","playTime":1209,"cover":"","coverThumb":"","seriesCover":[],"playCount":101,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":101,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""},{"id":"local-video-2","newsType":"SP","title":"测试短剧 第2集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/full.m3u8","h265Url":"","previewURL":"","playTime":1209,"cover":"","coverThumb":"","seriesCover":[],"playCount":102,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":102,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""},{"id":"local-video-3","newsType":"SP","title":"测试短剧 第3集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/full.m3u8","h265Url":"","previewURL":"","playTime":1209,"cover":"","coverThumb":"","seriesCover":[],"playCount":103,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":103,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""}]

function deriveKeyIv(nonce) {
  const L = Buffer.concat([ENCRYPT_KEY, nonce]);
  const half = L.length >> 1;
  const d1 = crypto.createHash('sha256').update(L).digest();
  const s1 = d1.subarray(8, 24);
  const d2 = crypto.createHash('sha256').update(Buffer.concat([s1, L.subarray(0, half)])).digest();
  const d3 = crypto.createHash('sha256').update(Buffer.concat([L.subarray(half), s1])).digest();
  const key = Buffer.concat([d2.subarray(0, 8), d3.subarray(8, 24), d2.subarray(24, 32)]);
  const iv = Buffer.concat([d3.subarray(0, 4), d2.subarray(12, 20), d3.subarray(28, 32)]);
  return { key, iv };
}

function encryptHashData(plaintext) {
  const nonce = crypto.randomBytes(12);
  const { key, iv } = deriveKeyIv(nonce);
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  const ciphertext = Buffer.concat([cipher.update(Buffer.from(plaintext, 'utf8')), cipher.final()]);
  return Buffer.concat([nonce, ciphertext]).toString('base64');
}

const OFFICIAL_API_BASE = 'https://hjjjjvbn.rlkfus.cn';
const OFFICIAL_TOKEN_FILE = path.join(__dirname, 'official_token.txt');
const OFFICIAL_CDN_HOSTS = ['https://mkkhsja.kuqawj.cn', 'https://sgdhsja.kuqawj.cn'];
const LOCAL_PUBLIC_BASE = 'https://38.76.211.134';
const OFFICIAL_X_USER_AGENT = 'DevID%3Dhj2_5c931374d8f6d7f0%3BDevType%3Ddada%3A37%3Aid%3DCP2A.260605.016%3BSysType%3Dandroid%3BVer%3D2.0.2%3BBuildID%3Djjwy.cousa.bmwrm';
const playbackCache = new Map();
const keyCache = new Map();

function readOfficialToken() {
  try {
    return fs.readFileSync(OFFICIAL_TOKEN_FILE, 'utf8').trim();
  } catch {
    return '';
  }
}

function decryptHashData(data) {
  const raw = Buffer.from(data, 'base64');
  const nonce = raw.subarray(0, 12);
  const ciphertext = raw.subarray(12);
  const { key, iv } = deriveKeyIv(nonce);
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
}

async function officialFetch(pathname, useApiHeaders) {
  const token = readOfficialToken();
  if (!token) throw new Error('official token missing');
  const headers = useApiHeaders
    ? {
        'user-agent': 'Dart/3.10 (dart:io)',
        'accept-encoding': 'identity',
        authorization: token,
        device: 'android',
        devicemodel: '24129PN74C',
        sid: '452c62ef789f4fdd8781f49714425278',
        'x-api-key': `timestamp=${Math.floor(Date.now() / 1000)};sign=0000000000000000000000000000000000000000;nonce=${crypto.randomUUID()}`,
        'x-user-agent': OFFICIAL_X_USER_AGENT,
      }
    : {
        'user-agent': 'ExoPlayer',
        'accept-encoding': 'identity',
      };
  const response = await fetch(`${OFFICIAL_API_BASE}${pathname}`, {
    headers,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`official HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function officialApiJson(pathname) {
  const raw = await officialFetch(pathname, true);
  const wrapper = JSON.parse(raw.toString('utf8'));
  const data = wrapper.hash && typeof wrapper.data === 'string'
    ? JSON.parse(decryptHashData(wrapper.data))
    : wrapper.data;
  if (!data) throw new Error('official empty data');
  return data;
}

function localPlaybackUrl(videoId) {
  return `${LOCAL_PUBLIC_BASE}/api/app/vid/h5/m3u8/v/${encodeURIComponent(videoId)}`;
}

function withLocalPlayback(video) {
  const url = localPlaybackUrl(video.id);
  return { ...video, sourceURL: url, h265Url: url, previewURL: url };
}

function rewriteOfficialPlaylist(text) {
  let index = 0;
  const originalKeyLine = text.split(/\r?\n/).find((line) => line.startsWith('#EXT-X-KEY:')) || '';
  const keyType = originalKeyLine.includes('/m3u8sec') ? 'm3u8sec' : 'sec';
  const keyUrl = `${LOCAL_PUBLIC_BASE}/api/app/vid/key/${keyType}`;
  return text.split(/\r?\n/).map((line) => {
    if (line.startsWith('#EXT-X-KEY:')) {
      return `#EXT-X-KEY:METHOD=AES-128,URI="${keyUrl}",IV=0x00000000000000000000000000000000`;
    }
    if (/^https?:\/\//.test(line)) {
      try {
        const parsed = new URL(line);
        return `${OFFICIAL_CDN_HOSTS[index++ % OFFICIAL_CDN_HOSTS.length]}${parsed.pathname}${parsed.search}`;
      } catch {
        return line;
      }
    }
    return line;
  }).join('\n');
}

async function getVideoPlaylist(videoId) {
  const cached = playbackCache.get(videoId);
  if (cached && cached.expiresAt > Date.now()) return cached.playlist;
  const info = await officialApiJson(`/api/app/vid/info?videoID=${encodeURIComponent(videoId)}&supportH265=true`);
  if (!info || !info.sourceURL) throw new Error('official sourceURL missing');
  const token = readOfficialToken();
  const playlistUrl = `${OFFICIAL_API_BASE}/api/app/vid/h5/m3u8/${info.sourceURL}?token=${encodeURIComponent(token)}&c=${encodeURIComponent(OFFICIAL_API_BASE)}`;
  const raw = await officialFetch(playlistUrl.replace(OFFICIAL_API_BASE, ''), false);
  const playlist = rewriteOfficialPlaylist(raw.toString('utf8'));
  playbackCache.set(videoId, { playlist, expiresAt: Date.now() + 5 * 60 * 1000 });
  if (playbackCache.size > 200) playbackCache.delete(playbackCache.keys().next().value);
  return playlist;
}

function base64url(value) {
  return Buffer.from(value).toString('base64url');
}

function makeLocalToken(payload, secret) {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify(payload));
  const signature = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

function buildLoginProfile(body, request) {
  const uid = 1000001;
  const now = new Date();
  const nowIso = now.toISOString();
  const devID = typeof body.devID === 'string' ? body.devID : '';
  const devType = typeof body.devType === 'string' ? body.devType : '';
  const devToken = typeof body.devToken === 'string' ? body.devToken : '';
  const sysType = typeof body.sysType === 'string' ? body.sysType : 'android';
  const ver = typeof body.ver === 'string' ? body.ver : '2.0.2';
  const registerIP = String(request.headers['x-forwarded-for'] || request.socket.remoteAddress || '').split(',')[0].trim();
  const puc = Buffer.from(JSON.stringify({ appID: 1, uid })).toString('base64');
  return {
    ...LOGIN_PROFILE_BASE,
    webToken: makeLocalToken({ exp: Math.floor(now.getTime() / 1000) + 7 * 86400, iat: Math.floor(now.getTime() / 1000), uid }, 'hg-drama-local-web'),
    appStoreCode: JSON.stringify({ puc }),
    token: makeLocalToken({ timestamp: now.getTime() * 1000000, type: 0, uid }, 'hg-drama-local-token'),
    imToken: Buffer.from(`local:${uid}`).toString('base64'),
    imUserId: uid,
    id: '6c0000000000000000000001',
    uid,
    devID,
    devType,
    devToken,
    registerIP,
    name: '测试',
    portrait: '',
    ver,
    lastVer: ver,
    sysType,
    lastSysType: sysType,
    oriVer: ver,
    lastVisitAt: nowIso,
    createdAt: nowIso,
    updatedAt: nowIso,
    DiscBindAt: nowIso,
    tid: `${now.getTime()}local`,
    districtCode: 'hgwebcom',
  };
}

function readJsonBody(request, limit = 65536) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    request.on('data', (chunk) => {
      total += chunk.length;
      if (total > limit) {
        reject(new Error('body too large'));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('invalid json'));
      }
    });
    request.on('error', reject);
  });
}

function encryptedResponse(data) {
  return {
    code: 200,
    data: encryptHashData(JSON.stringify(data)),
    hash: true,
    msg: '成功',
    time: new Date().toISOString(),
    tip: '',
  };
}

function sendJson(request, response, status, value) {
  const body = Buffer.from(JSON.stringify(value));
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': body.length,
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  response.end(body);
}

function bootstrapResponse(data) {
  return {
    code: 200,
    msg: '成功',
    tip: '',
    time: Math.floor(Date.now() / 1000),
    hash: false,
    data,
  };
}

function domainResponse() {
  // No verified domain configuration is available yet.
  return bootstrapResponse([]);
}


const LOCAL_WALLET = {
  id: '000000000000000000000001', uid: 1000001, amount: 0, freezeAmount: 0, income: 0,
  incomePot: 0, consumption: 0, money: 0, takeOut: 0, performance: 0, vidIncome: 0,
  proxyIncome: 0, proxyConsumption: 0, rewardIncome: '0', dedIncome: '0', usdtAmount: 0,
  waliProxyIncome: 0, nudeChatIncome: '0', fruitCoin: 0, integral: 0, downloadCount: 0,
  aiUndressFreeTimes: 0,
};
const LOCAL_DAICHONG = { isReconnect: false, traders: null, url: '', wsUrl: '', picUrl: '', userInfo: {}, chargeMoney: 0, limit: 0 };
const LOCAL_VIP_PRODUCT = {
  experimentId: '', experimentStatus: 'ACTIVE', variant: 'A', skinKey: '',
  uiConfig: { backgroundImage: '', badgeStyles: [] },
  list: [], integralList: [], daichong: LOCAL_DAICHONG, isNewUser: false,
};
function sendEncrypted(request, response, data) {
  request.resume();
  sendJson(request, response, 200, encryptedResponse(data));
}

function createHttpServer() {
  return http.createServer((request, response) => {
    let pathname;
    let searchParams;
    try {
      const parsedUrl = new URL(request.url, 'http://localhost');
      pathname = parsedUrl.pathname;
      searchParams = parsedUrl.searchParams;
    } catch {
      request.resume();
      sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      return;
    }

    if (pathname.startsWith('/media/hls/')) {
      const fileName = pathname.slice('/media/hls/'.length);
      if (/^[A-Za-z0-9_-]+\.(ts|m3u8)$/.test(fileName)) {
        const filePath = path.join(__dirname, 'media', 'hls', fileName);
        try {
          const data = fs.readFileSync(filePath);
          const contentType = fileName.endsWith('.m3u8') ? 'application/vnd.apple.mpegurl' : 'video/mp2t';
          response.writeHead(200, {
            'content-type': contentType,
            'content-length': data.length,
            'cache-control': 'public, max-age=3600',
            'x-content-type-options': 'nosniff',
          });
          response.end(request.method === 'HEAD' ? undefined : data);
          return;
        } catch {
          sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
          return;
        }
      }
    }

    const keyMatch = pathname.match(/^\/api\/app\/vid\/key\/(sec|m3u8sec)$/);
    if (keyMatch) {
      const keyType = keyMatch[1];
      const cached = keyCache.get(keyType);
      const sendKey = (key) => {
        response.writeHead(200, {
          'content-type': 'application/octet-stream',
          'content-length': key.length,
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        });
        response.end(request.method === 'HEAD' ? undefined : key);
      };
      if (cached && cached.expiresAt > Date.now()) {
        sendKey(cached.key);
        return;
      }
      if (readOfficialToken()) {
        officialFetch(`/api/app/vid/${keyType}?token=${encodeURIComponent(readOfficialToken())}`, false)
          .then((key) => {
            if (key.length !== 16) throw new Error('bad key');
            keyCache.set(keyType, { key, expiresAt: Date.now() + 5 * 60 * 1000 });
            sendKey(key);
          })
          .catch(() => {
            if (keyType === 'm3u8sec') {
              try { sendKey(fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'))); return; } catch {}
            }
            sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
          });
        return;
      }
      if (keyType === 'm3u8sec') {
        try { sendKey(fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'))); return; } catch {}
      }
      sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
      return;
    }

    if (pathname === '/api/app/vid/m3u8sec') {
      try {
        const key = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'));
        if (key.length !== 16) throw new Error('bad key');
        response.writeHead(200, {
          'content-type': 'application/octet-stream',
          'content-length': key.length,
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        });
        response.end(request.method === 'HEAD' ? undefined : key);
      } catch {
        sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
      }
      return;
    }

    if (pathname === '/api/app/vid/info') {
      const videoID = searchParams.get('videoID');
      if (videoID && !videoID.startsWith('local-video') && readOfficialToken()) {
        officialApiJson(`/api/app/vid/info?videoID=${encodeURIComponent(videoID)}&supportH265=true`)
          .then((video) => {
            if (!video || !video.id) throw new Error('official video missing');
            sendJson(request, response, 200, encryptedResponse(withLocalPlayback(video)));
          })
          .catch(() => {
            const fallback = HOME_VIDEOS.find((item) => item.id === videoID) || HOME_VIDEOS[0];
            sendJson(request, response, 200, encryptedResponse(fallback));
          });
        return;
      }
      const video = HOME_VIDEOS.find((item) => item.id === videoID) || HOME_VIDEOS[0];
      sendJson(request, response, 200, encryptedResponse(video));
      return;
    }

    const playbackMatch = pathname.match(/^\/api\/app\/vid\/h5\/m3u8\/v\/([A-Za-z0-9_-]+)$/);
    if (playbackMatch) {
      getVideoPlaylist(decodeURIComponent(playbackMatch[1]))
        .then((playlist) => {
          const body = Buffer.from(playlist);
          response.writeHead(200, {
            'content-type': 'application/vnd.apple.mpegurl',
            'content-length': body.length,
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          });
          response.end(request.method === 'HEAD' ? undefined : body);
        })
        .catch(() => {
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        });
      return;
    }

    if (pathname === '/api/app/vid/h5/m3u8' || pathname.startsWith('/api/app/vid/h5/m3u8/')) {
      let playlist;
      try {
        const raw = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'full.m3u8'), 'utf8');
        playlist = raw.split(/\r?\n/).map((line) => {
          if (!line || line.startsWith('#') || /^https?:\/\//.test(line)) return line;
          return `https://38.76.211.134/media/hls/${line}`;
        }).join('\n');
      } catch {
        playlist = [
          '#EXTM3U',
          '#EXT-X-VERSION:3',
          '#EXT-X-TARGETDURATION:11',
          '#EXT-X-MEDIA-SEQUENCE:0',
          '#EXTINF:10.416667,',
          'https://38.76.211.134/media/hls/real0.ts',
          '#EXTINF:1.000000,',
          'https://38.76.211.134/media/hls/real1.ts',
          '#EXTINF:2.333333,',
          'https://38.76.211.134/media/hls/real2.ts',
          '#EXT-X-ENDLIST',
          '',
        ].join('\n');
      }
      const body = Buffer.from(playlist);
      response.writeHead(200, {
        'content-type': 'application/vnd.apple.mpegurl',
        'content-length': body.length,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : body);
      return;
    }

    if (pathname === '/api/app/ping/domain') {
      sendJson(request, response, 200, encryptedResponse(DOMAIN_CONFIG));
      return;
    }

    if (pathname === '/api/app/ping/domain/refresh') {
      const keys = searchParams.getAll('keys');
      if (!keys.length) {
        sendJson(request, response, 200, encryptedResponse(DOMAIN_CONFIG));
        return;
      }
      const data = {};
      for (const key of keys) {
        if (key === 'paymentPopup') {
          data.paymentPopup = {
            paymentStatusPopup: DOMAIN_CONFIG.paymentStatusPopup,
            ...DOMAIN_CONFIG.paymentStatusPopupConfig,
          };
        } else if (Object.prototype.hasOwnProperty.call(DOMAIN_CONFIG, key)) {
          data[key] = DOMAIN_CONFIG[key];
        }
      }
      sendJson(request, response, 200, encryptedResponse(data));
      return;
    }

    if (pathname === '/api/app/modules/list/v2') {
      sendJson(request, response, 200, encryptedResponse(MODULES_LIST));
      return;
    }

    if (pathname === '/api/app/vid/user/count') {
      sendJson(request, response, 200, encryptedResponse({ isCan: true, watchCount: 1, totalWatchCount: 3 }));
      return;
    }

    if (pathname === '/api/app/video_gold_coin/list') {
      sendJson(request, response, 200, encryptedResponse({
        list: [],
        activityDetail: {
          startTime: '2026-11-06T00:00:00+08:00',
          endTime: '2027-03-31T00:00:00+08:00',
          balancePayment: false,
          activityTime: '2026-11-06T00:00:00+08:00',
          advanceAmount: 250,
          balanceAmount: 100,
          status: 0,
          totalCount: 1000,
        },
        hasNext: false,
        total: 0,
      }));
      return;
    }

    if (pathname === '/api/app/mine/announce/list') {
      sendJson(request, response, 200, encryptedResponse([]));
      return;
    }

    if (pathname === '/api/app/content/update-markers') {
      sendJson(request, response, 200, encryptedResponse({
        homeLatestAt: new Date().toISOString(),
        modules: [],
      }));
      return;
    }

    if (pathname === '/api/app/ping/checkMessageTip') {
      sendJson(request, response, 200, encryptedResponse({ newsTip: false }));
      return;
    }

    if (pathname === '/api/app/vid/home/new/list') {
      if (readOfficialToken()) {
        const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '30', 10) || 30));
        const pageNumber = Math.max(1, parseInt(searchParams.get('pageNumber') || '1', 10) || 1);
        const sortType = Math.max(0, parseInt(searchParams.get('sortType') || '1', 10) || 1);
        officialApiJson(`/api/app/vid/home/new/list?pageSize=${pageSize}&pageNumber=${pageNumber}&sortType=${sortType}`)
          .then((data) => {
            const videos = Array.isArray(data.videos) ? data.videos.filter((item) => item && item.id).map(withLocalPlayback) : [];
            sendJson(request, response, 200, encryptedResponse({ videos, hasNext: Boolean(data.hasNext) }));
          })
          .catch(() => {
            sendJson(request, response, 200, encryptedResponse({ videos: HOME_VIDEOS, hasNext: false }));
          });
        return;
      }
      sendJson(request, response, 200, encryptedResponse({ videos: HOME_VIDEOS, hasNext: false }));
      return;
    }


    if (pathname === '/api/app/mine/info') {
      sendEncrypted(request, response, buildLoginProfile({}, request));
      return;
    }

    if (pathname === '/api/app/mine/wallet') {
      sendEncrypted(request, response, LOCAL_WALLET);
      return;
    }

    if (pathname === '/api/app/mine/currencys') {
      sendEncrypted(request, response, { daichong: LOCAL_DAICHONG, list: [] });
      return;
    }

    if (pathname === '/api/app/mine/collect/infoList' || pathname === '/api/app/mine/like' || pathname === '/api/app/mine/publish') {
      sendEncrypted(request, response, { list: [], hasNext: false });
      return;
    }

    if (pathname === '/api/app/mine/follow' || pathname === '/api/app/mine/collect') {
      if (request.method === 'GET' || request.method === 'HEAD') { sendEncrypted(request, response, { list: [], hasNext: false }); return; }
      sendEncrypted(request, response, {});
      return;
    }

    if (pathname === '/api/app/mine/transaction' || pathname === '/api/app/mine/topay' || pathname === '/api/app/mine/feedback' || pathname === '/api/app/mine/inviteBind' || pathname === '/api/app/mine/privilege/consume' || pathname === '/api/app/mine/download/use' || pathname === '/api/app/mine/publish/delete' || pathname === '/api/app/mine/mobileBind' || pathname === '/api/app/mine/mobileLoginOnly') {
      sendEncrypted(request, response, {});
      return;
    }

    if (pathname === '/api/app/mine/iIncomes') {
      sendEncrypted(request, response, { hasNext: false, list: [] });
      return;
    }

    if (pathname === '/api/app/mine/buyVid') {
      sendEncrypted(request, response, { list: [], hasNext: false, total: 0 });
      return;
    }

    if (pathname === '/api/app/mine/zhangdan') {
      sendEncrypted(request, response, { income: '0.00', expenditure: '0.00', hasNext: false, list: [], haxNextMonth: false, month: 0, year: 0 });
      return;
    }

    if (pathname === '/api/app/mine/portrait') {
      sendEncrypted(request, response, { data: [] });
      return;
    }

    if (pathname === '/api/app/vip/product') {
      sendEncrypted(request, response, LOCAL_VIP_PRODUCT);
      return;
    }

    if (pathname === '/api/app/checkin/claim_vip') {
      sendEncrypted(request, response, {});
      return;
    }

    if (pathname === '/api/app/userinvite/info' || pathname === '/api/app/mine/userinvite/info') {
      sendEncrypted(request, response, { inviterCode: '', totalInvite: 0, list: [] });
      return;
    }

    if (pathname === '/api/app/userinvite/userlist' || pathname === '/api/app/mine/userinvite/userlist') {
      sendEncrypted(request, response, { list: [], hasNext: false });
      return;
    }

    if (pathname === '/api/app/userDetail') {
      sendEncrypted(request, response, buildLoginProfile({}, request));
      return;
    }

    if (pathname.startsWith('/api/app/mine/') && pathname !== '/api/app/mine/login') {
      sendEncrypted(request, response, {});
      return;
    }

    if (pathname === '/api/app/mine/login') {
      if (request.method !== 'POST') {
        request.resume();
        response.setHeader('allow', 'POST');
        sendJson(request, response, 405, { code: 4050, msg: 'method not allowed', data: null });
        return;
      }
      readJsonBody(request).then((body) => {
        sendJson(request, response, 200, encryptedResponse(buildLoginProfile(body, request)));
      }).catch(() => {
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      request.resume();
      response.setHeader('allow', 'GET, HEAD');
      sendJson(request, response, 405, { code: 4050, msg: 'method not allowed', data: null });
      return;
    }

    if (pathname === '/healthz') {
      sendJson(request, response, 200, { status: 'ok', service: serviceName, stage: 'bootstrap' });
      return;
    }

    if (pathname === '/ping/domain' || pathname === '/ping/domain/refresh') {
      sendJson(request, response, 200, domainResponse());
      return;
    }

    if (pathname === '/api/app/ping/check') {
      sendJson(request, response, 200, {
        code: 200,
        data: encryptHashData('{"response":"pong"}'),
        hash: true,
        msg: '成功',
        time: new Date().toISOString(),
        tip: '',
      });
      return;
    }

    sendJson(request, response, 404, {
      code: 4040,
      msg: '接口尚未实现',
      data: null,
    });
  });
}

if (require.main === module) {
  const host = process.env.HG_DRAMA_HOST || '127.0.0.1';
  const port = Number(process.env.HG_DRAMA_PORT || 48765);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('HG_DRAMA_PORT must be an integer in 1..65535');
  }

  const server = createHttpServer();
  server.listen(port, host, () => {
    process.stdout.write(`hg-drama-api listening on ${host}:${port}\n`);
  });
  server.on('error', (error) => {
    process.stderr.write(`hg-drama-api server error: ${error.code || error.name}\n`);
    process.exitCode = 1;
  });
}

module.exports = { createHttpServer, encryptHashData, deriveKeyIv, buildLoginProfile };

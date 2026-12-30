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

const HOME_VIDEOS = [{"id":"local-video-1","newsType":"SP","title":"测试短剧 第1集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/test.m3u8","h265Url":"","previewURL":"","playTime":60,"cover":"https://38.76.211.134/media/cover.jpg","coverThumb":"https://38.76.211.134/media/cover.jpg","seriesCover":[],"playCount":101,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":101,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""},{"id":"local-video-2","newsType":"SP","title":"测试短剧 第2集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/test.m3u8","h265Url":"","previewURL":"","playTime":60,"cover":"https://38.76.211.134/media/cover.jpg","coverThumb":"https://38.76.211.134/media/cover.jpg","seriesCover":[],"playCount":102,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":102,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""},{"id":"local-video-3","newsType":"SP","title":"测试短剧 第3集","content":"","tags":[],"sourceURL":"https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/test.m3u8","h265Url":"","previewURL":"","playTime":60,"cover":"https://38.76.211.134/media/cover.jpg","coverThumb":"https://38.76.211.134/media/cover.jpg","seriesCover":[],"playCount":103,"purchaseCount":0,"likeCount":0,"commentCount":0,"shareCount":0,"coins":0,"size":0,"resolution":"","ratio":0,"status":1,"reason":"","freeTime":60,"isHideLocation":false,"freeArea":false,"createdAt":"2026-12-30T18:12:14.002+08:00","reviewAt":"2026-12-30T18:12:14.002+08:00","isTopping":false,"isRecommend":false,"isChoosen":true,"rewarded":"0","originCoins":0,"collectCount":0,"pageViewCount":103,"seedLinkUrl":"","seedSize":0,"seedPlayTime":0,"previewStart":0,"richText":"","timeNodeList":null,"downloadAllow":1,"showType":0,"lsjId":"","showFreeTrialBadge":false,"freeTrialRemaining":1,"canUseFreeTrial":false,"publisher":{"districtCode":"","uid":1000001,"name":"本地作者","gender":"","portrait":"","hasLocked":false,"hasBanned":false,"vipLevel":0,"isVip":false,"rechargeLevel":0,"superUser":false,"activeValue":0,"officialCert":false,"age":0,"follows":0,"fans":0,"totalWorks":3,"summary":"","awards":null,"upTag":"","vipName":"","vipExpireDate":"1970-01-01T08:00:00+08:00","hasFollowed":false},"location":{"id":"","city":"","cover":"","visit":0,"createdAt":"2026-12-30T18:13:14.482+08:00"},"vidStatus":{"hasPaid":false,"todayRank":0,"todayPlayCnt":0,"hasLiked":false,"hasCollected":false},"comment":{"uid":0,"name":"","portrait":"","cid":"","content":"","likeCount":0,"isAuthor":false,"createdAt":"2026-12-30T18:13:14.482+08:00"},"watch":{"watchCount":0,"isWatch":false,"isFreeWatch":false},"happinessPlazaTop":0,"discountAreaPrice":0,"videoTypeId":"","videoTypeName":""}]
const PLACEHOLDER_COVER = '/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYzLjI0LjEwMAD/2wBDAAgYGBwYHCEhISEhISckJygoKCcnJycoKCgrKyszMzMrKysoKCsrMDAzMzc5NzQ0MzQ5OTw8PEhIRUVUVFdnZ3z/xABNAAEBAAAAAAAAAAAAAAAAAAAABgEBAQEAAAAAAAAAAAAAAAAAAAQFEAEAAAAAAAAAAAAAAAAAAAAAEQEAAAAAAAAAAAAAAAAAAAAA/8AAEQgCgAFoAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8AkwG8vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/9k=';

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
      const allowed = new Set(['test.m3u8', 'test0.ts', 'test1.ts']);
      if (allowed.has(fileName)) {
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

    if (pathname === '/media/cover.jpg') {
      const image = Buffer.from(PLACEHOLDER_COVER, 'base64');
      response.writeHead(200, {
        'content-type': 'image/jpeg',
        'content-length': image.length,
        'cache-control': 'public, max-age=3600',
        'x-content-type-options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : image);
      return;
    }

    if (pathname === '/api/app/vid/info') {
      const videoID = searchParams.get('videoID');
      const video = HOME_VIDEOS.find((item) => item.id === videoID) || HOME_VIDEOS[0];
      sendJson(request, response, 200, encryptedResponse(video));
      return;
    }

    if (pathname === '/api/app/vid/h5/m3u8' || pathname.startsWith('/api/app/vid/h5/m3u8/')) {
      const playlist = [
        '#EXTM3U',
        '#EXT-X-VERSION:3',
        '#EXT-X-TARGETDURATION:2',
        '#EXT-X-MEDIA-SEQUENCE:0',
        '#EXTINF:2.000000,',
        'https://38.76.211.134/media/hls/test0.ts',
        '#EXTINF:2.000000,',
        'https://38.76.211.134/media/hls/test1.ts',
        '#EXT-X-ENDLIST',
        '',
      ].join('\n');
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
      sendJson(request, response, 200, encryptedResponse({ videos: HOME_VIDEOS, hasNext: false }));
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

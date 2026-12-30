'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { once } = require('node:events');
const { createHttpServer, deriveKeyIv } = require('./server');

function decryptHashData(data) {
  const raw = Buffer.from(data, 'base64');
  const nonce = raw.subarray(0, 12);
  const { key, iv } = deriveKeyIv(nonce);
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  return Buffer.concat([decipher.update(raw.subarray(12)), decipher.final()]).toString('utf8');
}

async function withServer(run) {
  const server = createHttpServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    const closed = once(server, 'close');
    server.close();
    server.closeAllConnections();
    await closed;
  }
}

test('health endpoint is JSON and does not disclose runtime details', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/healthz`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), {
      status: 'ok',
      service: 'hg-drama-api',
      stage: 'bootstrap',
    });
  });
});

test('HEAD health checks have headers and no response body', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/healthz`, { method: 'HEAD' });
    assert.equal(response.status, 200);
    assert.ok(Number(response.headers.get('content-length')) > 0);
    assert.equal(await response.text(), '');
  });
});

test('domain bootstrap returns a plaintext envelope with an empty list', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/ping/domain?probe=1`);
    assert.equal(response.status, 200);
    const value = await response.json();
    assert.equal(value.code, 200);
    assert.equal(value.msg, '成功');
    assert.equal(value.hash, false);
    assert.equal(value.tip, '');
    assert.ok(Number.isInteger(value.time));
    assert.deepEqual(value.data, []);
  });
});

test('domain refresh uses the same bootstrap shape', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/ping/domain/refresh`);
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).data, []);
  });
});

test('known connectivity check succeeds and unknown routes stay explicit', async () => {
  await withServer(async (base) => {
    const check = await fetch(`${base}/api/app/ping/check`);
    assert.equal(check.status, 200);
    const value = await check.json();
    assert.equal(value.code, 200);
    assert.equal(value.hash, true);
    assert.equal(typeof value.data, 'string');
    assert.deepEqual(JSON.parse(decryptHashData(value.data)), { response: 'pong' });

    const missing = await fetch(`${base}/mine/info`);
    assert.equal(missing.status, 404);
    assert.equal((await missing.json()).code, 4040);
  });
});

test('device login returns an encrypted local profile', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/api/app/mine/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json;charset=UTF-8' },
      body: JSON.stringify({
        devID: 'hj2_test',
        devType: 'dada:37:id=test',
        devToken: 'test-token',
        sysType: 'android',
        ver: '2.0.2',
      }),
    });
    assert.equal(response.status, 200);
    const value = await response.json();
    assert.equal(value.code, 200);
    assert.equal(value.hash, true);
    assert.equal(value.msg, '成功');
    const profile = JSON.parse(decryptHashData(value.data));
    assert.equal(profile.uid, 1000001);
    assert.equal(profile.devID, 'hj2_test');
    assert.equal(profile.devToken, 'test-token');
    assert.equal(profile.name, '测试');
    assert.equal(profile.token.split('.').length, 3);
  });
});

test('login rejects unsupported methods and malformed bodies', async () => {
  await withServer(async (base) => {
    const wrongMethod = await fetch(`${base}/api/app/mine/login`);
    assert.equal(wrongMethod.status, 405);
    assert.equal(wrongMethod.headers.get('allow'), 'POST');

    const badBody = await fetch(`${base}/api/app/mine/login`, { method: 'POST', body: '{bad' });
    assert.equal(badBody.status, 400);
  });
});

test('app domain config and modules list return encrypted safe placeholders', async () => {
  await withServer(async (base) => {
    const domain = await (await fetch(`${base}/api/app/ping/domain`)).json();
    assert.equal(domain.code, 200);
    assert.equal(domain.hash, true);
    const domainData = JSON.parse(decryptHashData(domain.data));
    assert.deepEqual(domainData.ads, { adsInfoList: [], announList: null });
    assert.equal(domainData.sourceList.length, 2);
    assert.equal(domainData.sourceList[0].type, 'VID');
    assert.deepEqual(domainData.sourceList[0].domain.map((item) => item.url), [
      'https://mkkhsja.kuqawj.cn',
      'https://j7u7g.com',
      'https://sgdhsja.kuqawj.cn',
    ]);
    assert.equal(domainData.sourceList[1].type, 'IMAGE');
    assert.equal(domainData.sourceList[1].domain[0].url, 'https://zzxcvb.kuqawj.cn');
    assert.equal(domainData.advanceStatus.activityStatus, false);
    assert.equal(domainData.paymentGuide.enabled, false);

    const modules = await (await fetch(`${base}/api/app/modules/list/v2`)).json();
    assert.equal(modules.code, 200);
    assert.equal(modules.hash, true);
    const moduleData = JSON.parse(decryptHashData(modules.data));
    assert.deepEqual(moduleData.homePage, []);
    assert.deepEqual(moduleData.dramaPage, []);
  });
});

test('home startup endpoints return encrypted safe placeholders', async () => {
  await withServer(async (base) => {
    const count = await (await fetch(`${base}/api/app/vid/user/count`)).json();
    assert.deepEqual(JSON.parse(decryptHashData(count.data)), { isCan: true, watchCount: 1, totalWatchCount: 3 });

    const coin = await (await fetch(`${base}/api/app/video_gold_coin/list?pageNumber=1&pageSize=8`)).json();
    const coinData = JSON.parse(decryptHashData(coin.data));
    assert.deepEqual(coinData.list, []);
    assert.equal(coinData.hasNext, false);
    assert.equal(coinData.activityDetail.balanceAmount, 1000);

    const announce = await (await fetch(`${base}/api/app/mine/announce/list?type=1`)).json();
    assert.deepEqual(JSON.parse(decryptHashData(announce.data)), []);

    const markers = await (await fetch(`${base}/api/app/content/update-markers`)).json();
    assert.deepEqual(JSON.parse(decryptHashData(markers.data)).modules, []);

    const tip = await (await fetch(`${base}/api/app/ping/checkMessageTip`)).json();
    assert.deepEqual(JSON.parse(decryptHashData(tip.data)), { newsTip: false });

    const home = await (await fetch(`${base}/api/app/vid/home/new/list?pageSize=30&pageNumber=1&sortType=1`)).json();
    const homeData = JSON.parse(decryptHashData(home.data));
    assert.equal(homeData.videos.length, 3);
    assert.equal(homeData.hasNext, false);
    assert.equal(homeData.videos[0].id, 'local-video-1');
    assert.equal(homeData.videos[0].sourceURL, 'https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/full.m3u8');
    assert.equal(homeData.videos[0].cover, '');

    const refresh = await (await fetch(`${base}/api/app/ping/domain/refresh?keys=paymentPopup&keys=paymentGuide`)).json();
    const refreshData = JSON.parse(decryptHashData(refresh.data));
    assert.equal(refreshData.paymentPopup.paymentStatusPopup, 'new_unpay');
    assert.equal(refreshData.paymentGuide.enabled, false);
  });
});

test('video detail, local placeholder cover and HLS playback are served', async () => {
  await withServer(async (base) => {
    const info = await (await fetch(`${base}/api/app/vid/info?videoID=local-video-2&supportH265=true`)).json();
    assert.equal(info.code, 200);
    assert.equal(info.hash, true);
    const video = JSON.parse(decryptHashData(info.data));
    assert.equal(video.id, 'local-video-2');
    assert.equal(video.title, '测试短剧 第2集');
    assert.equal(video.sourceURL, 'https://38.76.211.134/api/app/vid/h5/m3u8/media/hls/full.m3u8');

    const fallback = await (await fetch(`${base}/api/app/vid/info?videoID=missing`)).json();
    assert.equal(JSON.parse(decryptHashData(fallback.data)).id, 'local-video-1');

    const cover = await fetch(`${base}/media/cover.jpg`);
    assert.equal(cover.status, 404);

    const m3u8 = await fetch(`${base}/api/app/vid/h5/m3u8/media/hls/full.m3u8?token=test&c=https://test`);
    assert.equal(m3u8.status, 200);
    assert.equal(m3u8.headers.get('content-type'), 'application/vnd.apple.mpegurl');
    const m3u8Body = await m3u8.text();
    assert.match(m3u8Body, /https:\/\/(mkkhsja|sgdhsja)\.kuqawj\.cn\/.*\.ts\?/);
    assert.match(m3u8Body, /#EXT-X-KEY:METHOD=AES-128,URI="https:\/\/38\.76\.211\.134\/api\/app\/vid\/m3u8sec",IV=0x0+/);

    const key = await fetch(`${base}/api/app/vid/m3u8sec`);
    assert.equal(key.status, 200);
    assert.equal((await key.arrayBuffer()).byteLength, 16);

    const ts = await fetch(`${base}/media/hls/real0.ts`);
    assert.equal(ts.status, 200);
    assert.equal(ts.headers.get('content-type'), 'video/mp2t');
    assert.ok((await ts.arrayBuffer()).byteLength > 1000);

    const missing = await fetch(`${base}/media/hls/not-found.ts`);
    assert.equal(missing.status, 404);
  });
});

test('unsupported methods are rejected without accepting a body', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/ping/domain`, { method: 'POST', body: '{}' });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('allow'), 'GET, HEAD');
  });
});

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
    assert.deepEqual(domainData.sourceList, []);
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

test('unsupported methods are rejected without accepting a body', async () => {
  await withServer(async (base) => {
    const response = await fetch(`${base}/ping/domain`, { method: 'POST', body: '{}' });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('allow'), 'GET, HEAD');
  });
});

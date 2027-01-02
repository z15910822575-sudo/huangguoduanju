'use strict';

const http = require('node:http');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const serviceName = 'hg-drama-api';
const ENCRYPT_KEY = Buffer.from('65dc07d1b7915c6b2937432b091837a7', 'utf8');
const LOGIN_PROFILE_BASE = {"age":0,"collectionCount":0,"isVip":false,"promoteURL":"","inviterCode":"","city":"-","buyVidCount":0,"webToken":"","loginType":0,"appStoreCode":"","videoDiscountExpiration":"0001-01-01T00:00:00Z","newGoldVideoCoupon":null,"happinessPlazaCount":0,"totalInvite":0,"isFollow":false,"isPopUps":false,"whoringCard":{"hasWhoringCard":false,"detailInfo":[]},"adverAbTestShowType":30,"imEnabled":false,"imToken":"","imUserId":0,"dynamicConfigDomain":"","domainsQueryUrl":"","socketURL":"","id":"","uid":0,"devID":"","devType":"","devToken":"","registerIP":"","mobile":"","gender":"","name":"","portrait":"","summary":"","region":"","birthday":"","vipName":"","vipLevel":0,"hasLocked":false,"lockReason":"","lockAt":"0001-01-01T08:05:43+08:05","hasBanned":false,"forbidUpload":false,"token":"","watchCount":1,"appLock":"","trueScore":0,"ver":"2.0.2","lastVer":"2.0.2","sysType":"android","lastVisitAt":"2026-12-30T09:17:12.994+08:00","lastSysType":"android","vipExpireDate":"1970-01-01T08:00:00+08:00","coinMouthExpireDate":"0001-01-01T08:05:43+08:05","createdAt":"2026-12-30T09:17:12.019+08:00","updatedAt":"2026-12-30T17:26:13.321+08:00","mobileBindAt":null,"mobileUnBindAt":null,"isDAgent":false,"promotionCode":"","districtCode":"","promSeqe":"","isDirect":true,"DiscBindAt":"2026-12-30T09:17:12.019+08:00","superUser":false,"superUserExpire":"0001-01-01T08:05:43+08:05","merchantUser":0,"merchantUserExpire":"0001-01-01T08:05:43+08:05","activeValue":0,"officialCert":false,"taxLevel":0,"loginDays":1,"rewarded":"0","snapVip":false,"hasWhoringCard":false,"autoFollow":false,"hasEnteredGame":false,"louFengUnlockTimes":0,"goldVideoFreeExpire":"0001-01-01T08:05:43+08:05","weeklyActiveValue":0,"bankActName":"","originalSort":0,"puc":"","videoDeduction":3,"videoDeductionPayCount":0,"videoDeductionCount":0,"hasFirstChargeWaLi":false,"hasFirstChargeVID":false,"merchantAccount":"","payVidDiscount":0,"videoFreeExpiration":null,"passWord":"","email":"","emailCheckedAt":null,"account":"","accountBindAt":null,"userType":0,"loufengBookDiscountExpiration":"0001-01-01T08:05:43+08:05","totalWorks":0,"vidUploadCount":0,"coverUploadCount":0,"aiUndressCount":0,"awards":null,"awardsExpire":null,"follows":0,"fans":0,"upTag":"","likeCount":0,"chatPrice":0,"isAdvertiser":false,"allGoldVideoFree":false,"bannedTime":"0001-01-01T08:05:43+08:05","aiMateUid":"","broadcastExpire":"0001-01-01T00:00:00Z","dramaExpire":"0001-01-01T00:00:00Z","goldVideoFreeLimit":0,"sendMsgPrice":1,"isRegister":false,"tid":"","hasPrivateZone":false,"oriVer":"2.0.2","adGroup":"A","showProxy":true,"level":0,"current":0,"limit":0,"isUpgrade":false,"legacyMigrationEntryEnabled":false};

const DOMAIN_CONFIG = {"ssp":false,"ads":{"adsInfoList":[{"id":"2133954940197855248","title":"全国空降","description":"","cover":"rr196/upload-images/d27/common/2026-12-18/85e0edfee6e412020f121a992042c325.gif","href":"https://1224cpa47.lvnprt.cn","position":1,"positionName":"启动页","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000005","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/ffe98754a650626c37f9cd4f08fca0aa.jpg","href":"https://1229.y6y4p1j4.top:777","position":1,"positionName":"启动页","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691922","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/6fb721f33da54c3b6ddcbda3dc55ffa3.gif","href":"https://391b.3910296.cc","position":1,"positionName":"启动页","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2136312132540469252","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":3,"positionName":"16宫格弹窗广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855247","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":3,"positionName":"16宫格弹窗广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000014","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":3,"positionName":"16宫格弹窗广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691921","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":3,"positionName":"16宫格弹窗广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414672","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":3,"positionName":"16宫格弹窗广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076560","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":3,"positionName":"16宫格弹窗广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721483","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":3,"positionName":"16宫格弹窗广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000028","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":3,"positionName":"16宫格弹窗广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786699","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":3,"positionName":"16宫格弹窗广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000027","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":3,"positionName":"16宫格弹窗广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490763","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":3,"positionName":"16宫格弹窗广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122327735972749323","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":3,"positionName":"16宫格弹窗广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006602","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":3,"positionName":"16宫格弹窗广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000030","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":3,"positionName":"16宫格弹窗广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045771","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":3,"positionName":"16宫格弹窗广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000007","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":3,"positionName":"16宫格弹窗广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907189194754","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":3,"positionName":"16宫格弹窗广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667787","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":3,"positionName":"16宫格弹窗广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000031","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":3,"positionName":"16宫格弹窗广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398219","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000024","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000033","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520391","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000018","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000021","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237256","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116171","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588683","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769931","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000016","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":3,"positionName":"16宫格弹窗广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552843","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":3,"positionName":"16宫格弹窗广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108363","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":3,"positionName":"16宫格弹窗广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280331","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":3,"positionName":"16宫格弹窗广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000015","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":3,"positionName":"16宫格弹窗广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000011","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":3,"positionName":"16宫格弹窗广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000029","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":3,"positionName":"16宫格弹窗广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000026","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":3,"positionName":"16宫格弹窗广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451271","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":3,"positionName":"16宫格弹窗广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411024576516","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":3,"positionName":"16宫格弹窗广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2053850000063000012","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":3,"positionName":"16宫格弹窗广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2134852081152798731","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":3,"positionName":"16宫格弹窗广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250443","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":3,"positionName":"16宫格弹窗广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118155","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":3,"positionName":"16宫格弹窗广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819275","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":3,"positionName":"16宫格弹窗广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087562","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":3,"positionName":"16宫格弹窗广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2136312132540469251","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":4,"positionName":"首页顶部双横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855246","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":4,"positionName":"首页顶部双横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000043","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":4,"positionName":"首页顶部双横排广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691920","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":4,"positionName":"首页顶部双横排广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414671","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":4,"positionName":"首页顶部双横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076559","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":4,"positionName":"首页顶部双横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721482","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":4,"positionName":"首页顶部双横排广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000057","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":4,"positionName":"首页顶部双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786698","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":4,"positionName":"首页顶部双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000056","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":4,"positionName":"首页顶部双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490762","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":4,"positionName":"首页顶部双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122327735972749322","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":4,"positionName":"首页顶部双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006601","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":4,"positionName":"首页顶部双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000059","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":4,"positionName":"首页顶部双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045770","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":4,"positionName":"首页顶部双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000036","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":4,"positionName":"首页顶部双横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907189194753","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":4,"positionName":"首页顶部双横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667786","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":4,"positionName":"首页顶部双横排广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000060","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":4,"positionName":"首页顶部双横排广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398218","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000053","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000062","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520390","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000047","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000050","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237255","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116170","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588682","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769930","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000045","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":4,"positionName":"首页顶部双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552842","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":4,"positionName":"首页顶部双横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108362","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":4,"positionName":"首页顶部双横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280330","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":4,"positionName":"首页顶部双横排广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000044","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":4,"positionName":"首页顶部双横排广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000040","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":4,"positionName":"首页顶部双横排广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000058","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":4,"positionName":"首页顶部双横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000055","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":4,"positionName":"首页顶部双横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451270","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":4,"positionName":"首页顶部双横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411024576515","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":4,"positionName":"首页顶部双横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2053850000063000041","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":4,"positionName":"首页顶部双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2134852081152798730","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":4,"positionName":"首页顶部双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250442","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":4,"positionName":"首页顶部双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118154","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":4,"positionName":"首页顶部双横排广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819274","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":4,"positionName":"首页顶部双横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087561","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":4,"positionName":"首页顶部双横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2136312132540469250","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":5,"positionName":"专题之间2+1","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855245","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":5,"positionName":"专题之间2+1","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000072","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":5,"positionName":"专题之间2+1","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691919","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":5,"positionName":"专题之间2+1","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414670","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":5,"positionName":"专题之间2+1","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076558","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":5,"positionName":"专题之间2+1","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721481","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":5,"positionName":"专题之间2+1","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000086","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":5,"positionName":"专题之间2+1","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786697","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":5,"positionName":"专题之间2+1","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000085","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":5,"positionName":"专题之间2+1","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490761","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":5,"positionName":"专题之间2+1","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122327735972749321","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":5,"positionName":"专题之间2+1","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006600","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":5,"positionName":"专题之间2+1","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000088","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":5,"positionName":"专题之间2+1","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045769","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":5,"positionName":"专题之间2+1","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000065","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":5,"positionName":"专题之间2+1","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907189194752","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":5,"positionName":"专题之间2+1","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667785","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":5,"positionName":"专题之间2+1","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000089","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":5,"positionName":"专题之间2+1","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398217","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000082","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000091","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520389","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000076","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000079","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237254","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116169","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588681","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769929","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000074","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":5,"positionName":"专题之间2+1","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552841","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":5,"positionName":"专题之间2+1","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108361","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":5,"positionName":"专题之间2+1","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280329","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":5,"positionName":"专题之间2+1","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000073","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":5,"positionName":"专题之间2+1","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000069","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":5,"positionName":"专题之间2+1","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000087","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":5,"positionName":"专题之间2+1","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000084","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":5,"positionName":"专题之间2+1","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451269","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":5,"positionName":"专题之间2+1","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411024576514","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":5,"positionName":"专题之间2+1","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2053850000063000070","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":5,"positionName":"专题之间2+1","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2134852081152798729","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":5,"positionName":"专题之间2+1","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250441","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":5,"positionName":"专题之间2+1","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118153","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":5,"positionName":"专题之间2+1","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819273","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":5,"positionName":"专题之间2+1","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087560","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":5,"positionName":"专题之间2+1","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2136312132540469249","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":6,"positionName":"播放详情页横排小方块广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855244","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":6,"positionName":"播放详情页横排小方块广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000101","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":6,"positionName":"播放详情页横排小方块广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691918","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":6,"positionName":"播放详情页横排小方块广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414669","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":6,"positionName":"播放详情页横排小方块广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076557","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":6,"positionName":"播放详情页横排小方块广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721480","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":6,"positionName":"播放详情页横排小方块广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000115","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":6,"positionName":"播放详情页横排小方块广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786696","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":6,"positionName":"播放详情页横排小方块广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000114","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":6,"positionName":"播放详情页横排小方块广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490760","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":6,"positionName":"播放详情页横排小方块广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122327735972749320","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":6,"positionName":"播放详情页横排小方块广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006599","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":6,"positionName":"播放详情页横排小方块广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000117","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":6,"positionName":"播放详情页横排小方块广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045768","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":6,"positionName":"播放详情页横排小方块广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000094","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":6,"positionName":"播放详情页横排小方块广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907185000456","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":6,"positionName":"播放详情页横排小方块广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667784","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":6,"positionName":"播放详情页横排小方块广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000118","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":6,"positionName":"播放详情页横排小方块广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398216","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000111","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000120","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520388","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000105","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000108","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237253","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116168","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588680","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769928","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000103","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":6,"positionName":"播放详情页横排小方块广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552840","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":6,"positionName":"播放详情页横排小方块广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108360","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":6,"positionName":"播放详情页横排小方块广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280328","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":6,"positionName":"播放详情页横排小方块广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000102","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":6,"positionName":"播放详情页横排小方块广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000098","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":6,"positionName":"播放详情页横排小方块广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000116","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":6,"positionName":"播放详情页横排小方块广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000113","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":6,"positionName":"播放详情页横排小方块广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451268","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":6,"positionName":"播放详情页横排小方块广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411024576513","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":6,"positionName":"播放详情页横排小方块广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2053850000063000099","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":6,"positionName":"播放详情页横排小方块广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2134852081152798728","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":6,"positionName":"播放详情页横排小方块广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250440","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":6,"positionName":"播放详情页横排小方块广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118152","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":6,"positionName":"播放详情页横排小方块广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819272","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":6,"positionName":"播放详情页横排小方块广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087559","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":6,"positionName":"播放详情页横排小方块广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2136312132540469248","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":9,"positionName":"短视频悬浮广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855243","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":9,"positionName":"短视频悬浮广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000130","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":9,"positionName":"短视频悬浮广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691917","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":9,"positionName":"短视频悬浮广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414668","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":9,"positionName":"短视频悬浮广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076556","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":9,"positionName":"短视频悬浮广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721479","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":9,"positionName":"短视频悬浮广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000144","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":9,"positionName":"短视频悬浮广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786695","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":9,"positionName":"短视频悬浮广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000143","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":9,"positionName":"短视频悬浮广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490759","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":9,"positionName":"短视频悬浮广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122327735972749319","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":9,"positionName":"短视频悬浮广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006598","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":9,"positionName":"短视频悬浮广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000146","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":9,"positionName":"短视频悬浮广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045767","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":9,"positionName":"短视频悬浮广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000123","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":9,"positionName":"短视频悬浮广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907185000455","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":9,"positionName":"短视频悬浮广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667783","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":9,"positionName":"短视频悬浮广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000147","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":9,"positionName":"短视频悬浮广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398215","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000140","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000149","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520387","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000134","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000137","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237252","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116167","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588679","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769927","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000132","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":9,"positionName":"短视频悬浮广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552839","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":9,"positionName":"短视频悬浮广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108359","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":9,"positionName":"短视频悬浮广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280327","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":9,"positionName":"短视频悬浮广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000131","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":9,"positionName":"短视频悬浮广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000127","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":9,"positionName":"短视频悬浮广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000145","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":9,"positionName":"短视频悬浮广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000142","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":9,"positionName":"短视频悬浮广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451267","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":9,"positionName":"短视频悬浮广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411024576512","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":9,"positionName":"短视频悬浮广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2053850000063000128","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":9,"positionName":"短视频悬浮广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2134852081152798727","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":9,"positionName":"短视频悬浮广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250439","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":9,"positionName":"短视频悬浮广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118151","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":9,"positionName":"短视频悬浮广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819271","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":9,"positionName":"短视频悬浮广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087558","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":9,"positionName":"短视频悬浮广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2133954940197855242","title":"全国空降","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/727e94fa69fae1d51e5f25caab42d64c.gif","href":"https://1224cpa47.lvnprt.cn","position":11,"positionName":"海角列表插入广告8+1","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000156","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/34720b875dc73d700bad94cb14ddf9f8.gif","href":"https://1229.y6y4p1j4.top:777","position":11,"positionName":"海角列表插入广告8+1","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691916","title":"PG电子","description":"","cover":"sk150/upload-images/d27/common/2026-12-08/92b26490fcba46fcc9d6bb055392d429.gif","href":"https://391b.3910296.cc","position":11,"positionName":"海角列表插入广告8+1","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2130677547572076555","title":"巴黎人","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e98d7ca35511a158751ffb72536ac346.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":11,"positionName":"海角列表插入广告8+1","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2132805088297414667","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-23/d4a19bc299745a5b35001200693099ba.webp","href":"https://aiqhealthcare.com","position":11,"positionName":"海角列表插入广告8+1","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2133954940197855241","title":"全国空降","description":"","cover":"rr196/upload-images/d27/common/2026-12-18/85e0edfee6e412020f121a992042c325.gif","href":"https://1224cpa47.lvnprt.cn","position":12,"positionName":"短视频全屏广告图5+1","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000163","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/ffe98754a650626c37f9cd4f08fca0aa.jpg","href":"https://1229.y6y4p1j4.top:777","position":12,"positionName":"短视频全屏广告图5+1","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691915","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/6fb721f33da54c3b6ddcbda3dc55ffa3.gif","href":"https://391b.3910296.cc","position":12,"positionName":"短视频全屏广告图5+1","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2136312132536274952","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":13,"positionName":"小说详情页双横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855240","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":13,"positionName":"小说详情页双横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000172","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":13,"positionName":"小说详情页双横排广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691914","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":13,"positionName":"小说详情页双横排广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2132805088297414666","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":13,"positionName":"小说详情页双横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130677547572076554","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":13,"positionName":"小说详情页双横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721478","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":13,"positionName":"小说详情页双横排广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2053850000063000186","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":13,"positionName":"小说详情页双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490758","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":13,"positionName":"小说详情页双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000185","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":13,"positionName":"小说详情页双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2132134347676786694","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":13,"positionName":"小说详情页双横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2053850000063000184","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":13,"positionName":"小说详情页双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000188","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":13,"positionName":"小说详情页双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2130950580177006597","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":13,"positionName":"小说详情页双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045766","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":13,"positionName":"小说详情页双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2122327735972749318","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":13,"positionName":"小说详情页双横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000165","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":13,"positionName":"小说详情页双横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907185000454","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":13,"positionName":"小说详情页双横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667782","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":13,"positionName":"小说详情页双横排广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000189","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":13,"positionName":"小说详情页双横排广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2131320471842398214","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000174","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520386","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237251","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000182","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000191","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000179","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116166","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769926","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000176","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588678","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":13,"positionName":"小说详情页双横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563684043108358","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":13,"positionName":"小说详情页双横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563976050552838","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":13,"positionName":"小说详情页双横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280326","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":13,"positionName":"小说详情页双横排广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000173","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":13,"positionName":"小说详情页双横排广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000169","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":13,"positionName":"小说详情页双横排广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000187","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":13,"positionName":"小说详情页双横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451266","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":13,"positionName":"小说详情页双横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411020382216","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":13,"positionName":"小说详情页双横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2134852081152798726","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":13,"positionName":"小说详情页双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2053850000063000170","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":13,"positionName":"小说详情页双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250438","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":13,"positionName":"小说详情页双横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118150","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":13,"positionName":"小说详情页双横排广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819270","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":13,"positionName":"小说详情页双横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087557","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":13,"positionName":"小说详情页双横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2133954940197855239","title":"全国空降","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/727e94fa69fae1d51e5f25caab42d64c.gif","href":"https://1224cpa47.lvnprt.cn","position":50,"positionName":"视频播放前广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000198","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/34720b875dc73d700bad94cb14ddf9f8.gif","href":"https://1229.y6y4p1j4.top:777","position":50,"positionName":"视频播放前广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691913","title":"PG电子","description":"","cover":"sk150/upload-images/d27/common/2026-12-08/92b26490fcba46fcc9d6bb055392d429.gif","href":"https://391b.3910296.cc","position":50,"positionName":"视频播放前广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2130677547572076553","title":"巴黎人","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e98d7ca35511a158751ffb72536ac346.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":50,"positionName":"视频播放前广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2132805088297414665","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-23/d4a19bc299745a5b35001200693099ba.webp","href":"https://aiqhealthcare.com","position":50,"positionName":"视频播放前广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2136312132536274951","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":7,"positionName":"社区顶部横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855238","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":7,"positionName":"社区顶部横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000208","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":7,"positionName":"社区顶部横排广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691912","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":7,"positionName":"社区顶部横排广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2130677547572076552","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":7,"positionName":"社区顶部横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2132805088297414664","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":7,"positionName":"社区顶部横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721477","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":7,"positionName":"社区顶部横排广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2132134347676786693","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":7,"positionName":"社区顶部横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490757","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":7,"positionName":"社区顶部横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2130950580177006596","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":7,"positionName":"社区顶部横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000220","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":7,"positionName":"社区顶部横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2122327735972749317","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":7,"positionName":"社区顶部横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000224","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":7,"positionName":"社区顶部横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045765","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":7,"positionName":"社区顶部横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000201","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":7,"positionName":"社区顶部横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907185000453","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":7,"positionName":"社区顶部横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667781","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":7,"positionName":"社区顶部横排广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000225","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":7,"positionName":"社区顶部横排广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2053850000063000218","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237250","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588677","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000210","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000227","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000212","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2131320471842398213","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116165","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520385","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000215","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769925","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":7,"positionName":"社区顶部横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552837","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":7,"positionName":"社区顶部横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108357","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":7,"positionName":"社区顶部横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280325","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":7,"positionName":"社区顶部横排广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000209","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":7,"positionName":"社区顶部横排广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000205","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":7,"positionName":"社区顶部横排广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000222","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":7,"positionName":"社区顶部横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000223","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":7,"positionName":"社区顶部横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000221","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":7,"positionName":"社区顶部横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451265","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":7,"positionName":"社区顶部横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411020382215","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":7,"positionName":"社区顶部横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2134852081152798725","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":7,"positionName":"社区顶部横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2053850000063000206","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":7,"positionName":"社区顶部横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250437","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":7,"positionName":"社区顶部横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118149","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":7,"positionName":"社区顶部横排广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819269","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":7,"positionName":"社区顶部横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087556","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":7,"positionName":"社区顶部横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2136312132536274950","title":"哔咔漫画","description":"","cover":"rk66/upload-images/d27/common/2026-12-25/b8086c1b78cf0faff17bc3b96c0b7741.gif","href":"https://shaazzj.cn/?appId=30&dc=qkgiogrn","position":8,"positionName":"我的横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940197855237","title":"全国空降","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/333e5ab841921e8bfa5545f8889129a8.gif","href":"https://1224cpa47.lvnprt.cn","position":8,"positionName":"我的横排广告","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2053850000063000237","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/96d1b678a63290ebef3d4990d8df62f6.gif","href":"https://1229.y6y4p1j4.top:777","position":8,"positionName":"我的横排广告","sortCode":2,"coverImgSize":"","watchTime":0},{"id":"2116782838365691911","title":"PG电子","description":"","cover":"yp225/upload-images/d27/common/2026-12-08/4a79e7dbfd9338d1afe0d792eca75491.gif","href":"https://391b.3910296.cc","position":8,"positionName":"我的横排广告","sortCode":4,"coverImgSize":"","watchTime":0},{"id":"2130677547572076551","title":"巴黎人","description":"","cover":"m-one/upload-images/d27/common/2026-12-09/30f0441a6838d217fb0577d5b535ae04.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":8,"positionName":"我的横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2132805088297414663","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-22/3398f5af8fdcab9a815431a52e792b51.gif","href":"https://aiqhealthcare.com","position":8,"positionName":"我的横排广告","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2130591629695721476","title":"开元娱乐","description":"","cover":"yp225/upload-images/d27/common/2026-12-17/99b5701e80f429e8453b817fe3ffb602.gif","href":"https://407280.cc","position":8,"positionName":"我的横排广告","sortCode":28,"coverImgSize":"","watchTime":0},{"id":"2132134347676786692","title":"红果黄剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/bd1f354521a02da0480ac0d860e15db4.gif","href":"https://9vprllztvuntpy8s486vngyxy03m1c.nbfzv.cn/1_mfhg/dp1/qt.htm?hgz170","position":8,"positionName":"我的横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2122598930732490756","title":"免费-看剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-19/bce5c692b1d4635c3873505430d7e75d.gif","href":"https://j0r65mkurgv9j0tf5fsree19hrzglc.nwqegk.cn/1_mfkb/dp8/qt.htm?bcb139","position":8,"positionName":"我的横排广告","sortCode":29,"coverImgSize":"","watchTime":0},{"id":"2130950580177006595","title":"PG电子","description":"","cover":"hc194/upload-images/d27/common/2026-12-25/e525fe94a446aaf859cd3fb14f99a580.gif","href":"https://top352.com","position":8,"positionName":"我的横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000249","title":"游点涩","description":"","cover":"hc237/uploads/default/other/2026-10-12/844a0428c74e910e807705bb8fbed24a.gif","href":"https://tgpxdpgp.com/?channel=yds1601","position":8,"positionName":"我的横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2122327735972749316","title":"免费AI黄剧","description":"","cover":"sk150/upload-images/d27/common/2026-12-10/97e1b8e3f9c81197caf0068927a36ff3.gif","href":"https://nice58tyucdd2.qqgnoqz.cn/osv2/?channelCode=gfgg020","position":8,"positionName":"我的横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000253","title":"魔女契约","description":"","cover":"hc237/uploads/default/other/2026-10-14/85b4a46b9efafc33c322bf2e80e6d9b5.gif","href":"https://tgpxdpgp.com/game/detail/775?channel=jgg1601","position":8,"positionName":"我的横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2128491119501045764","title":"PG电子","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/bdfbb1d027e094e18ededff55f03f8ba.gif","href":"https://tk181.com","position":8,"positionName":"我的横排广告","sortCode":30,"coverImgSize":"","watchTime":0},{"id":"2053850000063000230","title":"成人短剧","description":"","cover":"hc237/uploads/default/other/2026-10-05/8274250790a26fce532c60d46670ba44.gif","href":"https://ncc.lixoyzveplymopzzoeudhgbyx.com/chan/ak0259/agw4Y","position":8,"positionName":"我的横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2130662907185000452","title":"抖阴黄剧","description":"","cover":"rr142/upload-images/d27/common/2026-12-22/29229125754229f07b218979b6cd0bf8.jpg","href":"https://8bmlihcbcr.ctvoum.cn/j1?p=p8&channelCode=dy101","position":8,"positionName":"我的横排广告","sortCode":35,"coverImgSize":"","watchTime":0},{"id":"2129072322510667780","title":"心动18","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/2ee44e59653d33ab39dae8cd584c23d4.gif","href":"https://go.xindong18.me/s/HzHdAY","position":8,"positionName":"我的横排广告","sortCode":40,"coverImgSize":"","watchTime":0},{"id":"2053850000063000254","title":"红果魔改","description":"","cover":"hc237/uploads/default/other/2026-10-15/723f7d676d8a4225f6be97fd16f0cafc.jpg","href":"https://binena.cc?qc=CFGREA","position":8,"positionName":"我的横排广告","sortCode":49,"coverImgSize":"","watchTime":0},{"id":"2053850000063000247","title":"黄火短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-03/37b94150d935686af937b7a756bdd1d1.gif","href":"https://lb86zg2j.rtfw093.com/2004/ckflkwzq","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135935968349237249","title":"XV暗网","description":"","cover":"rr196/upload-images/d27/common/2026-12-24/4f7c9f4c586e72b0ea41582f2411ba12.gif","href":"https://dmkn6rkmbjww3.cloudfront.net?dc=Wwfeymxm","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117572057026588676","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-03/ff6eac18ec5b122816d27491bc40ae72.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/ZIVGaF","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000239","title":"免费漫剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-04/7b502bee9b7fec3ff90f1ef5b123c280.gif","href":"https://bzl.kiqpitnqjwqkkjusfqwaknlez.com/chan/hgmj0030/adkqW","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000256","title":"芒果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-17/c5022609ab806f53c4f196e644b701af.gif","href":"https://rj5vnphb5z3.xyz?code=dw154","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000241","title":"AI豆包","description":"","cover":"hc237/uploads/default/other/2026-10-08/f782141a2bc84bab86db9946bebe5481.png","href":"https://c6x5l3282nr.2zk9ngui.work/ojktzims-13200","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2131320471842398212","title":"糖心短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-11/78b4c7ae6707e8212bca69b4e0d504c9.gif","href":"https://d38w4ytpmyvim.cloudfront.net/YtGiZjpp","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2117589154465116164","title":"免费短剧","description":"","cover":"hc237/upload-images/d27/common/2026-11-13/480d43ed23d261f9f71cfd001f70e778.gif","href":"https://2qc.ijojqainqwvfvtcsaukizrepqc.com/jw9lx/49975/KCMElU","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2135936287573520384","title":"91漫剧","description":"","cover":"rk66/upload-images/d27/common/2026-12-26/cb57a14f4b1e6301e40efd78c202e342.webp","href":"https://d13bt7q1w4ej4o.cloudfront.net?dc=vksDZx53","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2053850000063000244","title":"黄桃短剧","description":"","cover":"hc237/uploads/default/other/2026-10-10/ebdbab32c9c080c1307337fb35fe8712.png","href":"https://mafn.rxcmp1mqex.com/0e9092/3TM5DJ9T6F","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2128703641906769924","title":"蜜桃短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-04/d6d697858dcb1e49ab0b8b978ab8dbef.gif","href":"https://0kqzf.t4ka.cc/?ch=NMHdSYL6","position":8,"positionName":"我的横排广告","sortCode":50,"coverImgSize":"","watchTime":0},{"id":"2125563976050552836","title":"免费91","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e35cf3c71ecbfc72745dec40553f7471.png","href":"https://vf7jyc365.yjoiis.cn?channelCode=jyc365","position":8,"positionName":"我的横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2125563684043108356","title":"麻豆短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-22/b2f03da8339385d994edb04704af8a15.png","href":"https://kewxxm115.wchzx.cn?channelCode=xxm115","position":8,"positionName":"我的横排广告","sortCode":51,"coverImgSize":"","watchTime":0},{"id":"2122962506756280324","title":"18短剧","description":"","cover":"sk150/upload-images/d27/common/2026-11-25/288637ec657f6cdc24281d40017dac2d.gif","href":"https://18dju19.com/download?ch=ch21u3do&k=Odf4HvGP","position":8,"positionName":"我的横排广告","sortCode":69,"coverImgSize":"","watchTime":0},{"id":"2053850000063000238","title":"黄果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-06/e47fe5ecb76f1e20174458dde3377756.gif","href":"https://d3akx4gvflwow4.cloudfront.net?dc=RCKKZDSM","position":8,"positionName":"我的横排广告","sortCode":70,"coverImgSize":"","watchTime":0},{"id":"2053850000063000234","title":"91短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/c3bc5760f99fdacdbc2117e67b4c9df7.png","href":"https://dvbi6plx0g5x.cloudfront.net?dc=omA57Y3L","position":8,"positionName":"我的横排广告","sortCode":77,"coverImgSize":"","watchTime":0},{"id":"2053850000063000251","title":"蜜桃乌托邦","description":"","cover":"hc237/uploads/default/other/2026-10-14/92ada2e8a56aa0b9fafd5737fddc036d.gif","href":"https://tgpxdpgp.com/game/detail/244?channel=mtwtb1601","position":8,"positionName":"我的横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000252","title":"性界大战","description":"","cover":"hc237/uploads/default/other/2026-10-14/6d00009954c4d60355c447c7a41a9575.gif","href":"https://tgpxdpgp.com/game/detail/285?channel=spj1601","position":8,"positionName":"我的横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2053850000063000250","title":"欲女梦工厂","description":"","cover":"hc237/uploads/default/other/2026-03-31/ae71928f4274e7dd5d490e27cd8918c9.gif","href":"https://tgpxdpgp.com/game/detail/618?channel=tong1601","position":8,"positionName":"我的横排广告","sortCode":80,"coverImgSize":"","watchTime":0},{"id":"2128481927373451264","title":"樱花","description":"","cover":"rr142/upload-images/d27/common/2026-12-18/f3df1706a09080856423b0c1ef6b0647.gif","href":"https://alb-qmc8zpe7u2be9i0are.cn-hongkong.alb.aliyuncsslbintl.com:2368/mm.html?channelCode=yh127","position":8,"positionName":"我的横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2126716411020382214","title":"金蝶直播","description":"","cover":"m-one/upload-images/d27/common/2026-11-29/a7e4c17f511ef0c344598023515bf816.gif","href":"https://yvxk125kw.nhwwkg.com/jd/?channelCode=jindie6","position":8,"positionName":"我的横排广告","sortCode":90,"coverImgSize":"","watchTime":0},{"id":"2134852081152798724","title":"黄瓜视频","description":"","cover":"rr196/upload-images/d27/common/2026-12-21/08ba8bcf7560b3d41ff52037343acb0a.gif","href":"https://d3mlgkait9cdo6.cloudfront.net?dc=ETJ0BdnN","position":8,"positionName":"我的横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2053850000063000235","title":"禁果短剧","description":"","cover":"hc237/uploads/default/other/2026-10-03/eeaaef2ffdb1b887829cfd43f773a1d4.jpg","href":"https://d68r8b7dai7vz.cloudfront.net?dc=GhOWvCsd","position":8,"positionName":"我的横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2136323702015250436","title":"鉴片师","description":"","cover":"rr196/upload-images/d27/common/2026-12-25/6ad664b5b4c62fa1e8d0bcfceff87d7f.gif","href":"https://jianps11.com/","position":8,"positionName":"我的横排广告","sortCode":99,"coverImgSize":"","watchTime":0},{"id":"2125490604474118148","title":"黄泡泡短剧","description":"","cover":"yk136/upload-images/d27/common/2026-11-25/d04b9e66ad1719bc4a92d528a270f68a.gif","href":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hppndcps","position":8,"positionName":"我的横排广告","sortCode":130,"coverImgSize":"","watchTime":0},{"id":"2128857926279819268","title":"黄瓜短剧","description":"","cover":"yp225/upload-images/d27/common/2026-12-04/a8c7a8c983e50529afe99921054c3dde.gif","href":"https://d1sbuqa3w8fdbd.cloudfront.net?dc=vijldkff","position":8,"positionName":"我的横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2132310487016087555","title":"香蕉短剧","description":"","cover":"m-one/upload-images/d27/common/2026-12-14/545d114f16baf4d9568d38c481ea3d73.gif","href":"https://bet100.me/huangguo","position":8,"positionName":"我的横排广告","sortCode":999,"coverImgSize":"","watchTime":0},{"id":"2053850000063000393","title":"极速见效","description":"","cover":"hc237/uploads/default/other/2026-10-05/34720b875dc73d700bad94cb14ddf9f8.gif","href":"https://1229.y6y4p1j4.top:777","position":46,"positionName":"首页弹窗广告（新）","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2133954940193660928","title":"全国空降","description":"","cover":"yp225/upload-images/d27/common/2026-12-18/727e94fa69fae1d51e5f25caab42d64c.gif","href":"https://1224cpa47.lvnprt.cn","position":46,"positionName":"首页弹窗广告（新）","sortCode":0,"coverImgSize":"","watchTime":0},{"id":"2130677547572076544","title":"巴黎人","description":"","cover":"sk150/upload-images/d27/common/2026-12-09/e98d7ca35511a158751ffb72536ac346.gif","href":"https://hbsikk8r-1224-723701846.ap-northeast-3.elb.amazonaws.com/?cid=1520564","position":46,"positionName":"首页弹窗广告（新）","sortCode":6,"coverImgSize":"","watchTime":0},{"id":"2132805088297414656","title":"皇冠体育","description":"","cover":"rk66/upload-images/d27/common/2026-12-23/d4a19bc299745a5b35001200693099ba.webp","href":"https://aiqhealthcare.com","position":46,"positionName":"首页弹窗广告（新）","sortCode":6,"coverImgSize":"","watchTime":0}],"announList":[{"id":"6b35decf853dd512f8a3b6c4","title":"官方公告","content":"【官方公告】黄果短剧 2027 年元旦致用户书\n尊敬的黄果用户：\n岁序更替，华章日新。值此 2027 年元旦来临之际，黄果短剧全体同仁向您致以诚挚的节日问候与美好的新年祝愿！\n过去一年，感谢您的陪伴与支持。您的每一次观看、每一条反馈，都是我们不断前行的动力。\n新的一年，黄果短剧将继续专注于优质内容的创作，持续优化产品功能与观影体验，并不断提升服务质量，以更好的作品和服务回馈您的信任。\n为保障您的账号与权益安全，请认准黄果短剧官方网站 huangguo.com，并通过官方渠道下载应用、联系客服，谨防假冒网站及应用。\n祝您新年快乐，万事顺意！\n黄果短剧运营团队\n2026 年 12 月 31 日","cover":"","href":"","type":0,"time":"2026-12-31T00:00:00+08:00"}]},"sourceList":[{"id":"5e0b4bff02cfa8c2aaffbf4f","domain":[{"weight":50,"url":"https://mkkhsja.kuqawj.cn","desc":"线路1","status":0},{"weight":50,"url":"https://j7u7g.com","desc":"海外专线","status":0},{"weight":50,"url":"https://sgdhsja.kuqawj.cn","desc":"江苏河南","status":0}],"isActive":true,"type":"VID"},{"id":"5e6b99916c3d36a999a71491","domain":[{"weight":1,"url":"yinselinks://default/h5/app/qa","desc":"","status":0}],"isActive":true,"type":"FAQ"},{"id":"5dcbd3f35c64ae1e29cc63df","domain":[{"weight":1,"url":"https://hgdj.fm","desc":"","status":0}],"isActive":true,"type":"GUIDE"},{"id":"5db9b97c90b3d9aa37a9f2dd","domain":[{"weight":10,"url":"https://zzxcvb.kuqawj.cn","desc":"","status":0}],"isActive":true,"type":"IMAGE"},{"id":"611b96e7cb5675be1ea28093","domain":[{"weight":20,"url":"https://q5pm8g.pro","desc":"","status":0}],"isActive":true,"type":"AppStore"},{"id":"64645ab6b48c2d134c47e601","domain":[{"weight":22,"url":"https://t.me/+SADYe8BIKTFmMTM1","desc":"","status":0}],"isActive":true,"type":"TELEGRAM"},{"id":"5eec7458b64a8f42c13cc21c","domain":[{"weight":1,"url":"https://q5pm8g.pro","desc":"","status":0}],"isActive":true,"type":"WELFARE"},{"id":"5efaf89760f4161ef714b12c","domain":[{"weight":2,"url":"yinselink://allhuodong.com?token=&apihost&activityId=61178252cb5675be1ea271e2&appid=1&__title__=幸运九宫格","desc":"","status":0}],"isActive":true,"type":"ACT"},{"id":"5e6b99906c3d36a999a71475","domain":[{"weight":1,"url":"yinselinks://default/h5/app/proxy_rule","desc":"","status":0}],"isActive":true,"type":"PROXYRULE"},{"id":"658cec62bffe5ddcb39f22bf","domain":[{"weight":20,"url":"https://d25dxepit10l8r.cloudfront.net/","desc":"域名1","status":0}],"isActive":true,"type":"SHARE"},{"id":"5e0b53aa02cfa8c2aaffbf59","domain":[{"weight":20,"url":"https://d3mx52z63s1smn.cloudfront.net","desc":"","status":0}],"isActive":true,"type":"LAND"},{"id":"5e76f89d6c3d36a9995c3f82","domain":[{"weight":1,"url":"https://d25dxepit10l8r.cloudfront.net/","desc":"","status":0}],"isActive":true,"type":"QRCODE"},{"id":"66c40dbf2a51a6d65b564205","domain":[{"weight":10,"url":"cf230705/image/186/cr/28d/2uy/cc1884bf4941e24ed7d49e2640402d1e.webp","desc":"","status":0}],"isActive":true,"type":"preSaleBgImg"},{"id":"67b89130d37291fbb3fb8da2","domain":[{"weight":1,"url":"https://mp4.pjrwfe.cn","desc":"1","status":0}],"isActive":true,"type":"AUDIO"}],"domain":[],"systemConfigList":[],"totalWatch":3,"louFengH5":"https://d3nd57x75evb6z.cloudfront.net?appId=17","dataBuriedPoint":"https://d3nd57x75evb6z.cloudfront.net/api/embed/prd/dataAdd","ver":null,"jgArea":[{"id":"681a1cab2e303ebb0adf3ec3","name":"二次元区","img":"cf230705/image/2mc/2j9/2q4/29w/4626ff9cacb79e1950d6a9a154966895.webp","desc":"","link_type":1,"link_url":"https://d3ob0mljqfp8n8.cloudfront.net?dc=hpphgnd","mid":"650c1527c8adc51465ea1b45"},{"id":"68149130045fa89161067c8f","name":"限时特惠","img":"cf230705/image/1x/17m/8a/lw/5a1e3d37f8052c2804524c4676833337.gif","desc":"","link_type":2,"link_url":"yinseinner://advancePage","mid":"650c1527c8adc51465ea1b45"},{"id":"6b348fe3f6e913163adb02a2","name":"更多好片","img":"cf230705/image/31/xc/2yd/r7/88ba0409bf195e74af0887e4acc8f66e.webp","desc":"","link_type":1,"link_url":"https://d3qy0efskcifj4.cloudfront.net/?dc=KBXUOXBY","mid":"650c1527c8adc51465ea1b45"},{"id":"681491b5045fa89161067c92","name":"深夜社区","img":"cf230705/image/s3/8t/2t/wp/c8469fe85dc9f71c0954a22d145df8ca.gif","desc":"","link_type":2,"link_url":"yinseinner://Community_module?id=650c153ec8adc51465ea1b4a","mid":"650c1527c8adc51465ea1b45"},{"id":"68149193045fa89161067c91","name":"限时免费","img":"cf230705/image/1h6/22s/2fd/15b/31616a9ae76120da14102c54bb5b4671.webp","desc":"","link_type":1,"link_url":"https://d3qy0efskcifj4.cloudfront.net/?dc=KBXUOXBY","mid":"650c1527c8adc51465ea1b45"}],"randomBanner":"1+5","adsTimeLongVideo":15,"hlH5":"","luckyDrawIcon":"","luckyDrawH5":"","aiUndressPrice":200,"aiImageToVideoPrice":200,"aiTextToImagePrice":200,"aiTextToNovelPrice":500,"sendMsgPrice":1,"advanceStatus":{"activityStatus":false,"activityPopUp":false,"gameActivityPopUp":false,"gameActivityStatus":false,"balancePayment":false,"balanceAmount":100,"status":0,"startTime":"2026-11-06T00:00:00+08:00","endTime":"2027-03-31T00:00:00+08:00","oid":"","privilegeLimit":{"hasLimit":false,"limit":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"remain":{"todayCoinVideoCount":0,"todayLuckyDrawCount":0,"todayAiUndressCount":0,"todayDownloadCount":0}}},"aiBubble":[],"aiCharacterImg":"","broadcast":false,"storeIsOpen":false,"backgroundTheme":0,"advancePage":{"pageBackground":"cf230705/image/21v/pi/2dm/12h/b4a1cfc759041679c5538f25c8871760.png","pageVidBackground":"cf230705/image/fa/j7/2iq/2kr/b586232a87abad7f624153f5f4f4f05b.png","buttonBackground":"cf230705/image/2xh/2wq/1cg/1pc/d6998179dc15c2614a42a1bc8e72444c.gif","buttonWaitBackground":"cf230705/image/d8/15k/2ex/19r/4dea2a153003b2fc2a5a86e417538419.gif","buttonProcBackground":"cf230705/image/d8/15k/2ex/19r/4dea2a153003b2fc2a5a86e417538419.gif","enterBgWait":"cf230705/image/32r/1nu/n6/2lk/438cd241633dc3a708924ee248f37b92.gif","enterBgProc":"cf230705/image/2yp/1lb/221/332/1a61be736753a40169d76e4d4f670231.gif","popBgWait":"cf230705/image/2jt/8u/1jl/1kq/951e14c5d511187de7aa3ba1a732edaf.gif","popBgProc":"cf230705/image/2pv/2dd/1le/w9/e191f22252131565a5ef608fc72248a1.gif","banner":"cf230705/image/30m/kg/2zk/f6/dc822e01f84913b71b2ec31b46eb88c2.gif","bannerWait":"cf230705/image/30m/kg/2zk/f6/dc822e01f84913b71b2ec31b46eb88c2.gif","bannerProc":"cf230705/image/30m/kg/2zk/f6/dc822e01f84913b71b2ec31b46eb88c2.gif"},"hotSearchTerms":["学生","萝莉","国产","调教","巨乳","迷奸","少女","探花"],"searchHintWord":["自拍","情侣","反差婊","母狗","乱伦","主播","高颜值"],"festivalUi":"默认","bannerJump":{"3":{"id":"6a4dd0e60bf33b7b0b21c23c","position":3,"banner":"cf230705/image/x3/13l/64/os/402d98964042e51095dea47f3662d2a9.gif","title":"升级","url":"yinseinner://vip_page?id=6adbea03335bba5555380919","startAt":"2026-10-20T00:00:00+08:00","endAt":"2027-10-31T00:00:00+08:00","countdownType":0}},"bannerJumpList":[{"id":"6a4dd0e60bf33b7b0b21c23c","position":3,"banner":"cf230705/image/x3/13l/64/os/402d98964042e51095dea47f3662d2a9.gif","title":"升级","url":"yinseinner://vip_page?id=6adbea03335bba5555380919","startAt":"2026-10-20T00:00:00+08:00","endAt":"2027-10-31T00:00:00+08:00","countdownType":0},{"id":"6b324c255cc1f703a3727068","position":3,"banner":"cf230705/image/2el/22a/1m6/25a/cb528360da78d110f37878fb569625f1.webp","title":"恋综轮盘","url":"https://dkcv081c425jd.cloudfront.net?id=6b322fe9bf762f00d868b671&type=lottery&inner=1&appId=JHA-4002&sign=4JoYTv6qP9-ObUix9NMQTlKSCu9OdBSeGTMCjrRM3Pyy1B0Rc_TQ71EqQHBl2U5fOYSy4Nn_slCTy4gI6TsHLkluzMgKk7Afc8NiwbqluNnjzCEUp4L8pNweagOFrL7_LNB5X6cBkynSw1QOhyRQVtxVfCom_dyx4CkHChr0kWszy35yMHJrwzN_RAcdcgHb4ZOogmiDTu8OpxmOYbeZCc4AW_ZQ_c4NtncZEYZczrt_H-c4pHPODPbVJHYerZRb","startAt":"2026-12-28T00:00:00+08:00","endAt":"2027-01-30T00:00:00+08:00","countdownType":0}],"aiGirlFriend":true,"aiUndress":false,"aiImageChangeFace":false,"aiVideoChangeFace":false,"darkWebVipName":"至尊新人卡 / 至尊全网通","darkWebVipId":"6ad58d111dbcafb56f50c476","privateZoneVipName":"至尊新人卡 / 至尊全网通","privateZoneVipId":"6812f587abf672f142d9b684","recommendVipIds":[],"shortDramaCardId":"6adbea03335bba5555380919","dramaChannelConfig":{"bottomTabTitle":"短剧","defaultTab":"ai_drama","adEnabled":false,"tabs":[{"key":"live","title":"直播","enabled":true,"sort":1,"moduleId":""},{"key":"douyin","title":"短视频","enabled":true,"sort":2,"moduleId":""},{"key":"ai_drama","title":"AI短剧","enabled":true,"sort":3,"moduleId":"6a9bf75234f94ed003a8fc63"},{"key":"hot_drama","title":"热门短剧","enabled":true,"sort":4,"moduleId":"6a9bf63934f94ed003a8fc60"}]},"showShortDramaBubble":false,"shortDramaEntryPopupEnabled":true,"defaultEntryPage":"home","defaultEntryAudience":"all_users","newbieSaleTime":3,"qmdlUrl":"ttz.fm","aiMateH5":"https://www.l0ve69.com/?aId=4002","personalCenterBackground":"cf230705/image/a5/1v7/g5/2pv/5c006303849029b0327bf465a2fadab0.png","video1":"","video2":"","returnSaleVipIds":["6a45d6d9566f9aa643378f53","68fb84e46479be6e1a754de5","68371e5307bc9172334dc86b"],"oldReturnSaleTime":3,"reportUrl":"https://jhgnhsacas.cc","reportSdkConfig":"/pKxjP7PGAGbv5oUXYRA9Z24xnmtdOr+uPTsIRn/59jskY/NQMn03IePBGlKXsBNj2zh7UhGh+cggjB7PCDdRrbYmRuwALVPL7HfAI/dWiQt4ppVbpVWEi+3Qw1hsxjcLnWnjw58diB+H75BMrJUYNs5pYTG9qAkrJY3UhLdk2nDum+iXpfEaUZdA8zaJsHvlxi6BKLlUSwTed3zYAIBN3VlDaXi+rAe5UalqkkR5bCNZVnCXR6dqODJyOBvvZ9Su+YJS2qWgwwVWJb9rdhTlW01cLlKmVQGUviYUQjYpzlhaOpmAU1mDgQ5USR2aYjMesMpEgPx/Egs9EqUdb+VhNZp3Az2kJQQb0X422GifN4/uOoEiIhXqnVQxFJcxxpL42lLPLzI7k4j/v5TEOgjXNMU9JQs+iXmioVfA9qyknDPV4e4HaqVwvIQ+LjVwFfp7aHeSmSKRo0dtOEgQ9S9BzkYZaZXDC2OTy1Gezz3SVrJszTnUl99qw9NMI2SNLdsBsclkJoCzU+z5PcRgb4F2vr9lDsOfgGLxjM0dpqAzaW2hfgRfm8aPnoV1kGcdrPBPWQ61eipUSHSSfbPWPHsfiuisGRJ840bujENax/33RIBpZAuP3On13qv7EQAf+0D7O34N+0zfPr9z91ZQavYuowTuq8nrymH8eAoqrrJOEJWJnjNZPDcdCClH7AEqOnYlgZ1FHLs80xJuub9DxuqbHFW2Dclp/Srg7Ge0jjHUfmi6so9x3g7Ct6r0hzMu9/0gWbXAFziWlaGuxYBWwzUca/Uktz2zjAM9SttmA1R5l9V4XjIaxkxcPrEX4U2Vq1PLB4C2SBRFlLo7zmFfOKq/nxWRlZ+Ri59uVSYZvlcibyec1zT7DcSqZJX3TLIbQJkERb9oBmf3E2kaV3hZjhkybNRIMffKm6meC4p3mGkLREc0h25yC458jH17QyckTkk/LArfiSEBiWC7nwZL5BAUcIyyxftkwLzLZU9FSYKHhI68s054io3wZrqfU9tAjVF6WRcMIFsPbRvan5eYKORiZxO1yfooINmZeTo7aHeszSgfe8pC0WVcHgSLyv9zmF1nmrcn4yepCKz4k6DINPT/5gnJTTUR6yWQhgIwRFFcjUOwIBOuoxBRfZj6+sZt+z5XMKSjiz1L7x3MAMeqhPeEhVxFJTyiwW9s2Za7aOPz3YaRb1kBLqE8mPptC4B9w6KFk5+zHgtaikzImhaA7Gh8Geurw1MlKNnyX8/IoBNSYBlcsj7ENTz+K3PPBWPvIYCb9sv2ZlpKxy1ifmasSF3/Ss53bIBpYEz//0+sdByXqN1s8mrEugWnsX8n/28y8GLoN2JMlIw2awyMUEBetuZWMJXd3rFQytVrARQK4w5+wPE+2sFKh8L9KEFbofBpm8rdpg61xhtiViyRgybJxVbDBYdHliqTl9aMW1N2eS1x495S4MoY3kqP1fTtHxEzNpaqPz/DncVCEWsKjL488EIPcDIlyPhLBIydeErdZjoXcd+BE0ZdBTof9Ruzp7sfrRymqxC5DkQedHSdBqdRal3ld/3dE9tN2lG7zFbsrZ9a//HrngcJ8o5PHSeubIYXAgr0CVGXLLoNDR+V3Oc4WCA3jILf6QbVKmfgSJSIszpBgc8q5366E5wyEIsyXJJPsSiE4iWmICTf9WqJNrV1uh5BbXj+1GCSNU3jnpq3OUk/ldlI6clvepqjD3nv0I+Q4sa4mZXYJ78/N7Hed6d4inc3TzLfwDuWu/O1j6o3JXK2prwfXzTBLGEfewZko/SnlrFC1oWizWBza518ZlRjfuPSMuFIVd1XnE9YU458GGyoSbXSg0QITi7wyx9GaCY0D5YOzM7elKc0UJcXHhatGeOdFpO+m4RkkxUhRrWjdJ51FaTgwulISnkmuG2aoqKdFVO14ICcSrB1Zq9i3hwQo/aNeHoqR7h3epIT31p+TaXkAGnxERzlyX6JCM8aJHrQtfYQkR810d/aoMOeTtwsSu3Zx+3wNg0nc9NoNSkFimXqPHU94yjIqJqM6K17O4PBV++3gj6BjfbssN4K9GOTabCrU+KHyw28lO16LoVjahyOEYXBHxlaO6E8fpMnaFR161ifokpNekOa+9RkSRp55+hHDWxe9Wgy4+8lwnli9Zsnctu0zzRn+BTRCmOylWZooTjBQXrOurIYmI4wLnN28s+IvXupXitOZM","freeMark":false,"vipMark":false,"coinMark":false,"aiSwitchConf":[{"type":1,"sort":2,"isOpen":true},{"type":2,"sort":3,"isOpen":true},{"type":3,"sort":4,"isOpen":true},{"type":4,"sort":1,"isOpen":true},{"type":5,"sort":5,"isOpen":true},{"type":6,"sort":6,"isOpen":true},{"type":7,"sort":7,"isOpen":false}],"signIcon":"cf230705/image/2vi/td/3v/1x7/98bce3f378b4e0c7b09aba3c45f173da.png","darkWebEnable":false,"darkWebImg":"cf230705/image/22s/28y/2uf/1f2/2e7f96b59c563320b67138af560f2139.jpg","darkWebIcon":"","darkWebIconName":"暗网","paymentStatusPopup":"new_unpay","paymentStatusPopupConfig":{"homepage":"","homepageFlot":"","playPage":"","meTab":"","vipCard":"6adbea03335bba5555380919","lastDiscountTime":"2026-12-31T09:17:12.019+08:00"},"paymentGuide":{"enabled":false,"segment":"NEW_NEVER_PAID","scenes":{"DISCOUNT_COUNTDOWN":{"enabled":false,"show":false},"HOME_NEW_USER_FREE_TRIAL":{"enabled":false,"show":false,"totalWatchCount":3},"HOME_OLD_USER":{"enabled":false,"show":false},"VIDEO_BACK":{"enabled":false,"show":false},"VIDEO_PREVIEW_END":{"enabled":false,"show":false},"VIP_CENTER":{"enabled":false,"show":false},"VIP_CONTENT_UPDATE":{"enabled":false}}}};
if (DOMAIN_CONFIG.ads) DOMAIN_CONFIG.ads.adsInfoList = [];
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
const OFFICIAL_ACCOUNT_CONFIG = {
  uid: Number(String(process.env.HG_OFFICIAL_ACCOUNT_UID || '').trim()),
  devID: String(process.env.HG_OFFICIAL_DEV_ID || '').trim(),
  devType: String(process.env.HG_OFFICIAL_DEV_TYPE || '').trim(),
  devToken: String(process.env.HG_OFFICIAL_DEV_TOKEN || '').trim(),
  sysType: String(process.env.HG_OFFICIAL_SYS_TYPE || '').trim() || 'android',
  ver: String(process.env.HG_OFFICIAL_VER || '').trim() || '2.0.2',
  buildID: String(process.env.HG_OFFICIAL_BUILD_ID || '').trim() || 'jjwy.cousa.bmwrm',
  deviceModel: String(process.env.HG_OFFICIAL_DEVICE_MODEL || '').trim() || '24129PN74C',
  sid: String(process.env.HG_OFFICIAL_SID || '').trim() || '452c62ef789f4fdd8781f49714425278',
};
function officialAccountConfigured() {
  const c = OFFICIAL_ACCOUNT_CONFIG;
  return Number.isFinite(c.uid) && c.uid > 0 && Boolean(c.devID && c.devType && c.devToken && c.sysType && c.ver);
}
function officialXUserAgent() {
  const c = OFFICIAL_ACCOUNT_CONFIG;
  if (!officialAccountConfigured()) return OFFICIAL_X_USER_AGENT;
  return `DevID%3D${encodeURIComponent(c.devID)}%3BDevType%3D${encodeURIComponent(c.devType)}%3BSysType%3D${encodeURIComponent(c.sysType)}%3BVer%3D${encodeURIComponent(c.ver)}%3BBuildID%3D${encodeURIComponent(c.buildID)}`;
}
function officialApiHeaders(token, extra = {}) {
  return {
    'user-agent': 'Dart/3.10 (dart:io)',
    'accept-encoding': 'identity',
    ...(token ? { authorization: token } : {}),
    device: 'android',
    devicemodel: OFFICIAL_ACCOUNT_CONFIG.deviceModel,
    sid: OFFICIAL_ACCOUNT_CONFIG.sid,
    'x-api-key': `timestamp=${Math.floor(Date.now() / 1000)};sign=0000000000000000000000000000000000000000;nonce=${crypto.randomUUID()}`,
    'x-user-agent': officialXUserAgent(),
    ...extra,
  };
}
const playbackCache = new Map();
const playbackInfoCache = new Map();
const playbackInflight = new Map();
const videoInfoCache = new Map();
const videoInfoInflight = new Map();
const keyCache = new Map();
const segmentPlanCache = new Map();
const segmentBufferCache = new Map();
const proxyGetCache = new Map();

// 片源失效的视频在列表接口中暂时过滤，避免客户端反复加载失败；上游恢复后到期自动重试
const badPlaybackVideos = new Map();
for (const id of ['681b689505828daa49ed4d8c']) badPlaybackVideos.set(id, Date.now() + 7 * 86400000);
function markBadPlaybackVideo(videoId, ttlMs = 24 * 60 * 60 * 1000) {
  if (!videoId) return;
  badPlaybackVideos.set(String(videoId), Date.now() + ttlMs);
  if (badPlaybackVideos.size > 500) badPlaybackVideos.delete(badPlaybackVideos.keys().next().value);
}
function isBadPlaybackVideo(videoId) {
  if (!videoId) return false;
  const id = String(videoId);
  const until = badPlaybackVideos.get(id);
  if (!until) return false;
  if (until <= Date.now()) { badPlaybackVideos.delete(id); return false; }
  return true;
}

const officialTokenCache = { path: OFFICIAL_TOKEN_FILE, mtimeMs: -1, size: -1, token: '' };
const officialTokenHealth = { ok: null, checkedAt: 0, error: '', warningLogged: false };
function officialTokenStateFile() {
  return STATE_DIR ? path.join(STATE_DIR, 'official_token.txt') : '';
}
function activeOfficialTokenFile() {
  const stateFile = officialTokenStateFile();
  if (stateFile) {
    try { fs.accessSync(stateFile, fs.constants.F_OK); return stateFile; } catch {}
  }
  return OFFICIAL_TOKEN_FILE;
}
function readOfficialToken() {
  const file = activeOfficialTokenFile();
  try {
    const stat = fs.statSync(file);
    if (officialTokenCache.path === file
      && officialTokenCache.mtimeMs === stat.mtimeMs
      && officialTokenCache.size === stat.size) {
      return officialTokenCache.token;
    }
    const token = fs.readFileSync(file, 'utf8').trim();
    officialTokenCache.path = file;
    officialTokenCache.mtimeMs = stat.mtimeMs;
    officialTokenCache.size = stat.size;
    officialTokenCache.token = token;
    return token;
  } catch {
    officialTokenCache.mtimeMs = -1;
    officialTokenCache.size = -1;
    officialTokenCache.token = '';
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

const officialTokenRefresh = { inFlight: null, lastAttemptAt: 0, lastSuccessAt: 0, lastError: '', lastReason: '' };
const OFFICIAL_REFRESH_COOLDOWN_MS = 30 * 1000;
const OFFICIAL_REFRESH_MAX_AGE_MS = Math.max(
  60 * 1000,
  Number(process.env.HG_OFFICIAL_REFRESH_MAX_AGE_MS || 12 * 60 * 60 * 1000) || 12 * 60 * 60 * 1000,
);
function makeOfficialAuthError(message) {
  const error = new Error(message);
  error.code = 'OFFICIAL_AUTH_INVALID';
  return error;
}
function isOfficialAuthError(error) {
  if (!error) return false;
  if (error.code === 'OFFICIAL_AUTH_INVALID') return true;
  const message = String(error.message || error);
  return /^official HTTP 401\b/i.test(message) || /^official token missing\b/i.test(message) || /official code (401|5009)\b/.test(message);
}
function officialAuthErrorFromWrapper(wrapper) {
  if (!wrapper || typeof wrapper !== 'object') return null;
  const code = Number(wrapper.code);
  if (!Number.isFinite(code) || code === 200) return null;
  const msg = String(wrapper.msg || '');
  if (code === 401 || code === 5009 || /登录凭证|登录失效|登录已过期|未登录|token.*(?:无效|过期|失效)/i.test(msg)) {
    return makeOfficialAuthError(`official code ${wrapper.code}${msg ? `: ${msg}` : ''}`);
  }
  return null;
}
function writeOfficialTokenFile(token) {
  const oldToken = readOfficialToken();
  const target = officialTokenStateFile() || OFFICIAL_TOKEN_FILE;
  try {
    if (STATE_DIR && oldToken && oldToken !== token) {
      try { fs.writeFileSync(path.join(STATE_DIR, 'official_token.bak'), oldToken, { mode: 0o600 }); } catch {}
    }
  } catch {}
  fs.writeFileSync(target, token, { mode: 0o600 });
  try { fs.chmodSync(target, 0o600); } catch {}
  const stat = fs.statSync(target);
  officialTokenCache.path = target;
  officialTokenCache.mtimeMs = stat.mtimeMs;
  officialTokenCache.size = stat.size;
  officialTokenCache.token = token;
}
async function refreshOfficialToken(reason = 'manual') {
  if (officialTokenRefresh.inFlight) return officialTokenRefresh.inFlight;
  if (!officialAccountConfigured()) throw new Error('official refresh credentials not configured');
  if (officialTokenRefresh.lastError && Date.now() - officialTokenRefresh.lastAttemptAt < OFFICIAL_REFRESH_COOLDOWN_MS) {
    throw new Error(`official refresh cooldown: ${officialTokenRefresh.lastError}`);
  }
  officialTokenRefresh.lastAttemptAt = Date.now();
  officialTokenRefresh.lastReason = reason;
  const c = OFFICIAL_ACCOUNT_CONFIG;
  const task = (async () => {
    const response = await fetch(`${OFFICIAL_API_BASE}/api/app/mine/login`, {
      method: 'POST',
      headers: officialApiHeaders('', { 'content-type': 'application/json' }),
      body: JSON.stringify({ devID: c.devID, devType: c.devType, sysType: c.sysType, ver: c.ver, uid: c.uid, devToken: c.devToken }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`official login HTTP ${response.status}`);
    const wrapper = await response.json();
    if (!wrapper || Number(wrapper.code) !== 200) {
      throw new Error(`official login code ${wrapper && wrapper.code}${wrapper && wrapper.msg ? `: ${wrapper.msg}` : ''}`);
    }
    let data = wrapper.data;
    if (wrapper.hash && typeof data === 'string') data = JSON.parse(decryptHashData(data));
    const user = data && typeof data === 'object' && data.user ? data.user : data;
    const token = String((user && user.token) || (data && data.token) || '').trim();
    if (!token || token.split('.').length !== 3) throw new Error('official login token missing');
    writeOfficialTokenFile(token);
    officialTokenRefresh.lastSuccessAt = Date.now();
    officialTokenRefresh.lastError = '';
    officialTokenHealth.ok = true;
    officialTokenHealth.checkedAt = Date.now();
    officialTokenHealth.error = '';
    officialTokenHealth.warningLogged = false;
    console.log('[official-token] refreshed', reason, 'len=' + token.length, 'uid=' + (Number(user && user.uid) || c.uid));
    return token;
  })().catch((error) => {
    officialTokenRefresh.lastError = error && error.message ? error.message : String(error);
    console.warn('[official-token] refresh failed:', officialTokenRefresh.lastError);
    throw error;
  }).finally(() => {
    officialTokenRefresh.inFlight = null;
  });
  officialTokenRefresh.inFlight = task;
  return task;
}

const MEDIA_UPSTREAM_MAX_CONCURRENCY = 4;
const MEDIA_UPSTREAM_MAX_RETRIES = 2;
let mediaUpstreamActive = 0;
const mediaUpstreamWaiters = [];
function runMediaUpstream(task) {
  return new Promise((resolve, reject) => {
    const start = () => {
      mediaUpstreamActive += 1;
      Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => {
          mediaUpstreamActive -= 1;
          const next = mediaUpstreamWaiters.shift();
          if (next) next();
        });
    };
    if (mediaUpstreamActive < MEDIA_UPSTREAM_MAX_CONCURRENCY) start();
    else mediaUpstreamWaiters.push(start);
  });
}
function isRetryableMediaStatus(status) {
  return status === 408 || status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}
async function mediaUpstreamFetch(url, headers) {
  let lastError = null;
  for (let attempt = 0; attempt <= MEDIA_UPSTREAM_MAX_RETRIES; attempt += 1) {
    try {
      return await runMediaUpstream(async () => {
        const response = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}`);
          error.statusCode = response.status;
          try { await response.arrayBuffer(); } catch {}
          throw error;
        }
        return Buffer.from(await response.arrayBuffer());
      });
    } catch (error) {
      lastError = error;
      const retryable = Boolean(error) && (error.statusCode === undefined || isRetryableMediaStatus(error.statusCode));
      if (!retryable || attempt >= MEDIA_UPSTREAM_MAX_RETRIES) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    }
  }
  throw lastError || new Error('upstream failed');
}

async function officialFetch(pathname, useApiHeaders) {
  const token = readOfficialToken();
  if (!token) throw new Error('official token missing');
  const headers = useApiHeaders
    ? officialApiHeaders(token)
    : {
        'user-agent': 'ExoPlayer',
        'accept-encoding': 'identity',
      };
  const url = `${OFFICIAL_API_BASE}${pathname}`;
  if (useApiHeaders) {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
    if (!response.ok) {
      await response.arrayBuffer().catch(() => {});
      if (response.status === 401) throw makeOfficialAuthError(`official HTTP ${response.status}`);
      throw new Error(`official HTTP ${response.status}`);
    }
    return Buffer.from(await response.arrayBuffer());
  }
  try {
    return await mediaUpstreamFetch(url, headers);
  } catch (error) {
    if (error && error.statusCode) throw new Error(`official HTTP ${error.statusCode}`);
    throw error;
  }
}

async function fetchOfficialApiJsonOnce(pathname, options) {
  const raw = await officialFetch(pathname, true);
  const wrapper = JSON.parse(raw.toString('utf8'));
  const authError = officialAuthErrorFromWrapper(wrapper);
  if (authError) throw authError;
  if (options && options.requireSuccess && wrapper && wrapper.code !== undefined && Number(wrapper.code) !== 200) {
    throw new Error(`official code ${wrapper.code}${wrapper.msg ? `: ${wrapper.msg}` : ''}`);
  }
  const data = wrapper.hash && typeof wrapper.data === 'string'
    ? JSON.parse(decryptHashData(wrapper.data))
    : wrapper.data;
  if (!data) throw new Error('official empty data');
  return data;
}

async function officialApiJson(pathname, options) {
  try {
    return await fetchOfficialApiJsonOnce(pathname, options);
  } catch (error) {
    if (!isOfficialAuthError(error)) throw error;
    await refreshOfficialToken('api-json');
    return fetchOfficialApiJsonOnce(pathname, options);
  }
}

async function checkOfficialTokenHealth() {
  const checkedAt = Date.now();
  if (officialAccountConfigured()) {
    try {
      let aged = true;
      try {
        const stat = fs.statSync(activeOfficialTokenFile());
        aged = Date.now() - stat.mtimeMs >= OFFICIAL_REFRESH_MAX_AGE_MS;
      } catch {}
      if (aged) await refreshOfficialToken('scheduled-refresh');
    } catch (error) {
      console.warn('[official-token] scheduled refresh failed:', error && error.message ? error.message : String(error));
    }
  }
  try {
    if (!readOfficialToken()) throw new Error('official token missing');
    const home = await officialApiJson('/api/app/vid/home/new/list?pageNumber=1&pageSize=1', { requireSuccess: true });
    if (!home || typeof home !== 'object' || !Array.isArray(home.videos)) {
      throw new Error('unexpected official response');
    }
    officialTokenHealth.ok = true;
    officialTokenHealth.checkedAt = checkedAt;
    officialTokenHealth.error = '';
    if (officialTokenHealth.warningLogged) {
      officialTokenHealth.warningLogged = false;
      console.log('[official-token] valid again');
    }
  } catch (error) {
    officialTokenHealth.ok = false;
    officialTokenHealth.checkedAt = checkedAt;
    officialTokenHealth.error = error && error.message ? error.message : String(error);
    if (!officialTokenHealth.warningLogged) {
      officialTokenHealth.warningLogged = true;
      console.warn('[official-token] invalid or expired:', officialTokenHealth.error);
    }
  }
  return officialTokenHealth;
}

async function fetchOfficialApiJsonPostOnce(pathname, body) {
  const token = readOfficialToken();
  if (!token) throw new Error('official token missing');
  const response = await fetch(`${OFFICIAL_API_BASE}${pathname}`, {
    method: 'POST',
    headers: officialApiHeaders(token, { 'content-type': 'application/json' }),
    body: JSON.stringify(body || {}),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    await response.arrayBuffer().catch(() => {});
    if (response.status === 401) throw makeOfficialAuthError(`official HTTP ${response.status}`);
    throw new Error(`official HTTP ${response.status}`);
  }
  const raw = Buffer.from(await response.arrayBuffer());
  const wrapper = JSON.parse(raw.toString('utf8'));
  const authError = officialAuthErrorFromWrapper(wrapper);
  if (authError) throw authError;
  const data = wrapper.hash && typeof wrapper.data === 'string'
    ? JSON.parse(decryptHashData(wrapper.data))
    : wrapper.data;
  if (!data) throw new Error('official empty data');
  return data;
}

async function officialApiJsonPost(pathname, body) {
  try {
    return await fetchOfficialApiJsonPostOnce(pathname, body);
  } catch (error) {
    if (!isOfficialAuthError(error)) throw error;
    await refreshOfficialToken('api-json-post');
    return fetchOfficialApiJsonPostOnce(pathname, body);
  }
}

async function fetchOfficialVideoPlay(urlPath, body, token) {
  if (!token) throw new Error('official token missing');
  const response = await fetch(`${OFFICIAL_API_BASE}${urlPath}`, {
    method: 'POST',
    headers: officialApiHeaders(token, { 'content-type': 'application/json' }),
    body: JSON.stringify(body || {}),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    await response.arrayBuffer().catch(() => {});
    if (response.status === 401) throw makeOfficialAuthError(`official HTTP ${response.status}`);
    throw new Error(`official HTTP ${response.status}`);
  }
  const wrapper = await response.json();
  const authError = officialAuthErrorFromWrapper(wrapper);
  if (authError) throw authError;
  return wrapper;
}

const VIDEO_PRICE_COINS = 10;
const DEFAULT_UID = 1000001;
const KEY_TICKET_SECRET = String(process.env.HG_TICKET_SECRET || '').trim() || crypto.randomBytes(32).toString('hex');
if (!String(process.env.HG_TICKET_SECRET || '').trim()) console.warn('[security] HG_TICKET_SECRET not set; using ephemeral signing secret');
const STATE_DIR = (process.env.STATE_DIRECTORY || '').split(':')[0];
const STATE_FILE = STATE_DIR ? path.join(STATE_DIR, 'state.json') : '';
let appState = loadAppState();

function emptyWallet(uid) {
  return {
    id: '000000000000000000000001', uid, amount: 0, freezeAmount: 0, income: 0,
    incomePot: 0, consumption: 0, money: 0, takeOut: 0, performance: 0, vidIncome: 0,
    proxyIncome: 0, proxyConsumption: 0, rewardIncome: '0', dedIncome: '0', usdtAmount: 0,
    waliProxyIncome: 0, nudeChatIncome: '0', fruitCoin: 0, integral: 0, downloadCount: 0,
    downloadTodayCount: 0, downloadRemain: 0, downloadDay: '',
    aiUndressFreeTimes: 0,
  };
}

function loadAppState() {
  if (!STATE_FILE) return { users: {} };
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    try { fs.chmodSync(STATE_FILE, 0o600); } catch {}
    return parsed && typeof parsed === 'object' && parsed.users ? parsed : { users: {} };
  } catch (error) {
    if (error && error.code !== 'ENOENT') console.error('[state-load] failed:', error.message);
    return { users: {} };
  }
}

let appStateSaveTimer = null;
let appStateSaveRetryTimer = null;
let appStateSaving = false;
let appStateDirty = false;

function stateTempPath() {
  return `${STATE_FILE}.${process.pid}.tmp`;
}

function scheduleAppStateSave(delayMs = 100) {
  if (!STATE_FILE) return;
  appStateDirty = true;
  if (appStateSaving) return;
  if (appStateSaveTimer) return;
  appStateSaveTimer = setTimeout(() => {
    appStateSaveTimer = null;
    flushAppState().catch((error) => console.error('[state-save] unexpected:', error && error.message));
  }, Math.max(10, delayMs));
  if (appStateSaveTimer.unref) appStateSaveTimer.unref();
}

async function flushAppState() {
  if (!STATE_FILE) return;
  if (appStateSaving) { appStateDirty = true; return; }
  if (!appStateDirty) return;
  appStateDirty = false;
  appStateSaving = true;
  const tmp = stateTempPath();
  const snapshot = JSON.stringify(appState);
  try {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    await fs.promises.writeFile(tmp, snapshot, { mode: 0o600 });
    try { await fs.promises.chmod(tmp, 0o600); } catch {}
    await fs.promises.rename(tmp, STATE_FILE);
  } catch (error) {
    appStateDirty = true;
    console.error('[state-save] failed:', error && error.message);
    try { fs.rmSync(tmp, { force: true }); } catch {}
    if (!appStateSaveRetryTimer) {
      appStateSaveRetryTimer = setTimeout(() => {
        appStateSaveRetryTimer = null;
        flushAppState().catch((err) => console.error('[state-save] retry failed:', err && err.message));
      }, 2000);
      if (appStateSaveRetryTimer.unref) appStateSaveRetryTimer.unref();
    }
  } finally {
    appStateSaving = false;
    if (appStateDirty && !appStateSaveTimer && !appStateSaveRetryTimer) scheduleAppStateSave(100);
  }
}

function flushAppStateSync() {
  if (!STATE_FILE || !appStateDirty) return;
  const tmp = stateTempPath();
  try {
    fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
    fs.writeFileSync(tmp, JSON.stringify(appState), { mode: 0o600 });
    try { fs.chmodSync(tmp, 0o600); } catch {}
    fs.renameSync(tmp, STATE_FILE);
    appStateDirty = false;
    console.log('[state-save] flushed on shutdown');
  } catch (error) {
    console.error('[state-save] shutdown flush failed:', error && error.message);
  }
}

function saveAppState() {
  if (!STATE_FILE) return;
  scheduleAppStateSave();
}

const deviceRegisterAttempts = new Map();
function checkDeviceRegisterRate(ip) {
  const limitRaw = Number(process.env.HG_DEVICE_REGISTER_LIMIT_PER_HOUR || 20);
  const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? Math.trunc(limitRaw) : 20;
  const key = String(ip || 'unknown').slice(0, 64);
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  let list = (deviceRegisterAttempts.get(key) || []).filter((t) => now - t < windowMs);
  if (list.length >= limit) {
    deviceRegisterAttempts.set(key, list);
    return false;
  }
  list.push(now);
  deviceRegisterAttempts.set(key, list);
  if (deviceRegisterAttempts.size > 5000) {
    for (const [k, v] of deviceRegisterAttempts) {
      if (!v || !v.some((t) => now - t < windowMs)) deviceRegisterAttempts.delete(k);
    }
  }
  return true;
}

const actionRateMap = new Map();
function checkActionRate(key, limit, windowMs) {
  const k = String(key || '').slice(0, 160);
  const now = Date.now();
  let list = (actionRateMap.get(k) || []).filter((t) => now - t < windowMs);
  if (list.length >= limit) {
    actionRateMap.set(k, list);
    return false;
  }
  list.push(now);
  actionRateMap.set(k, list);
  if (actionRateMap.size > 20000) {
    for (const [rk, rv] of actionRateMap) {
      if (!rv || !rv.some((t) => now - t < windowMs)) actionRateMap.delete(rk);
    }
  }
  return true;
}

function getUser(uid = DEFAULT_UID) {
  const key = String(uid || DEFAULT_UID);
  if (!appState.users[key]) {
    appState.users[key] = {
      uid: Number(key),
      wallet: emptyWallet(Number(key)),
      unlocks: {},
      orders: [],
      transactions: [],
      createdAt: new Date().toISOString(),
    };
    saveAppState();
  }
  const user = appState.users[key];
  if (!user.wallet) user.wallet = emptyWallet(Number(key));
  if (!user.unlocks) user.unlocks = {};
  if (!user.dramaUnlocks) user.dramaUnlocks = {};
  if (!user.orders) user.orders = [];
  if (!user.transactions) user.transactions = [];
  if (!user.likes || typeof user.likes !== 'object') user.likes = {};
  if (!user.collects || typeof user.collects !== 'object') user.collects = {};
  if (!user.follows || typeof user.follows !== 'object') user.follows = {};
  if (!user.mediaBookshelf || typeof user.mediaBookshelf !== 'object' || Array.isArray(user.mediaBookshelf)) user.mediaBookshelf = {};
  if (!user.mediaBuys || typeof user.mediaBuys !== 'object' || Array.isArray(user.mediaBuys)) user.mediaBuys = {};
  if (!Array.isArray(user.feedback)) user.feedback = [];
  if (!Array.isArray(user.withdrawals)) user.withdrawals = [];
  if (!Array.isArray(user.coupons)) user.coupons = [];
  if (!user.migration || typeof user.migration !== 'object') user.migration = { status: 'none', verified: false };
  if (!Array.isArray(appState.socialPosts)) appState.socialPosts = [];
  if (!Array.isArray(appState.socialComments)) appState.socialComments = [];
  return user;
}

function mediaShelfExtractId(data) {
  const src = data && typeof data === 'object' ? data : {};
  const nested = src.media || src.book || src.item || src.content || (src.data && typeof src.data === 'object' ? src.data : null);
  const pick = (obj) => {
    if (!obj || typeof obj !== 'object') return '';
    for (const k of ['mediaId', 'mediaID', 'media_id', 'contentId', 'contentID', 'content_id', 'bookId', 'bookID', 'bookshelfId', 'shelfId', 'id', '_id', 'fstID']) {
      if (obj[k] !== undefined && obj[k] !== null && String(obj[k]).trim()) return String(obj[k]).trim();
    }
    return '';
  };
  return pick(src) || pick(nested) || '';
}

function mediaShelfHasId(data) {
  if (!data || typeof data !== 'object') return false;
  if (mediaShelfExtractId(data)) return true;
  if (data.likeType !== undefined && data.likeType !== null && String(data.likeType).trim()) return true;
  return false;
}

function mediaShelfDelete(uid, body) {
  const user = getUser(uid);
  const targets = new Set();
  const candidates = [body, body && body.media, body && body.book, body && body.data].filter((x) => x && typeof x === 'object');
  for (const c of candidates) {
    for (const k of ['mediaId', 'mediaID', 'contentId', 'contentID', 'bookId', 'bookshelfId', 'shelfId', 'id', '_id']) {
      if (c[k] !== undefined && c[k] !== null && String(c[k]).trim()) targets.add(String(c[k]).trim());
    }
  }
  const directId = mediaShelfExtractId(body);
  if (directId) targets.add(directId);
  if (!targets.size && body && body.likeType !== undefined && body.likeType !== null) targets.add(String(body.likeType));
  let removed = 0;
  for (const key of Object.keys(user.mediaBookshelf || {})) {
    const rec = user.mediaBookshelf[key];
    if (targets.has(key) || (rec && targets.has(String(rec.id || ''))) || (rec && targets.has(String(rec.mediaId || ''))) || (rec && targets.has(String(rec.contentId || '')))) {
      delete user.mediaBookshelf[key];
      removed += 1;
    }
  }
  if (removed) saveAppState();
  console.log('[media-bookshelf-del]', uid, [...targets].join(','), removed);
  return removed;
}

async function mediaShelfAdd(uid, body) {
  const user = getUser(uid);
  const nested = (body && (body.media || body.book || body.item || body.content)) || null;
  let id = mediaShelfExtractId(body);
  if (!id) id = `media-${Date.now()}`;
  let info = nested && typeof nested === 'object' ? nested : null;
  if (!info && id && readOfficialToken() && !id.startsWith('media-')) {
    try {
      const fetched = await officialApiJson(`/api/app/media/info?id=${encodeURIComponent(id)}`);
      if (fetched && typeof fetched === 'object' && !Array.isArray(fetched)) info = fetched;
    } catch {}
  }
  const base = info && typeof info === 'object' ? info : {};
  const flat = body && typeof body === 'object' ? body : {};
  const record = {
    ...base,
    id,
    mediaId: String(base.mediaId || base.id || flat.mediaId || flat.mediaID || id),
    contentId: String(base.contentId || flat.contentId || flat.contentID || id),
    title: String(base.title || base.name || flat.title || flat.name || ''),
    name: String(base.name || base.title || flat.name || flat.title || ''),
    cover: String(base.cover || base.coverUrl || base.img || flat.cover || flat.coverUrl || flat.img || ''),
    mediaType: base.mediaType !== undefined ? base.mediaType : (flat.mediaType !== undefined ? flat.mediaType : flat.showType),
    showType: base.showType !== undefined ? base.showType : flat.showType,
    tagId: base.tagId !== undefined ? base.tagId : flat.tagId,
  };
  user.mediaBookshelf[id] = record;
  saveAppState();
  console.log('[media-bookshelf-add]', uid, id, record.title || '-');
  return record;
}

function buildInviteCode(uid) {
  return `HG${Number(uid || DEFAULT_UID).toString(36).toUpperCase()}`;
}

function ensureMyInviteCode(user) {
  if (!user.myInviteCode) user.myInviteCode = buildInviteCode(user.uid);
  return user.myInviteCode;
}

function findInviteUserByCode(code) {
  const raw = String(code || '').trim();
  if (!raw) return null;
  const upper = raw.toUpperCase();
  for (const u of Object.values(appState.users || {})) {
    if (!u) continue;
    const own = ensureMyInviteCode(getUser(u.uid));
    if (own.toUpperCase() === upper || String(u.uid) === raw) return u;
  }
  if (/^HG[0-9A-Z]+$/i.test(raw)) {
    const decoded = parseInt(raw.slice(2), 36);
    if (Number.isFinite(decoded) && decoded > 0 && appState.users && appState.users[String(decoded)]) {
      return appState.users[String(decoded)];
    }
  }
  return null;
}

function inviteUserSummary(u) {
  const uid = Number(u.uid || 0);
  const profile = getUserProfile(uid);
  return {
    uid,
    userID: uid,
    name: profile.name || (u.profile && u.profile.name) || `用户${uid}`,
    nickname: profile.name || `用户${uid}`,
    portrait: profile.portrait || '',
    avatar: profile.portrait || '',
    inviteTime: u.invitedAt || u.createdAt || '',
    createdAt: u.invitedAt || u.createdAt || '',
    status: 1,
  };
}

function formatBillTime(value) {
  const date = new Date(value || Date.now());
  if (Number.isNaN(date.getTime())) return '';
  return new Date(date.getTime() + 8 * 3600000).toISOString().replace('Z', '+08:00');
}

function buildBillEntry(t, index, uid = 0, coinBalance = 0) {
  const at = formatBillTime(t && (t.at || t.createdAt || t.time));
  const coins = Number(t && t.coins || 0);
  const money = Number(t && t.money || 0);
  const integral = Number(t && t.integral || 0);
  const type = String(t && t.type || '');
  const titleMap = {
    watch: '金币解锁视频', drama_watch: '金币解锁短剧', recharge: '充值', reward: '奖励发放',
    checkin: '签到奖励', withdraw: '提现', integral: '积分兑换',
  };
  const title = String(t && (t.title || t.desc || titleMap[type]) || '账户变动');
  const desc = String(t && (t.desc || t.title || titleMap[type]) || '账户变动');
  const tranTypeIntMap = { checkin: 42, reward: 42, recharge: 41, watch: 50, drama_watch: 51, withdraw: 60, integral: 42 };
  const realAmount = type === 'recharge' || type === 'withdraw'
    ? (money / 100).toFixed(2).replace(/\.00$/, '')
    : String(coins);
  return {
    id: String(t && (t.orderId || t.id) || `${type || 'tx'}-${index || 0}-${at}`),
    uid: Number(uid || 0),
    purchaseOrder: String(t && t.orderId || ''),
    productID: null,
    type,
    title,
    tranType: title,
    tranTypeInt: Number(tranTypeIntMap[type] || 0),
    desc,
    coins,
    amount: coins,
    actualAmount: coins,
    realAmount,
    integral,
    actualIntegral: integral,
    realIntegral: String(integral),
    money: String(money || 0),
    wlRealAmount: '0',
    status: 1,
    orderId: String(t && t.orderId || ''),
    videoId: String(t && t.videoId || ''),
    contentId: String(t && (t.contentId || '') || ''),
    packageId: String(t && t.packageId || ''),
    fruitCoin: 0,
    fruitCoinBalance: Number(coinBalance || 0),
    downloadCount: 0,
    lotteryTimes: 0,
    aiMatePoint: 0,
    realAiMatePoint: 0,
    createdAt: at,
    at,
  };
}

function isVideoUnlocked(uid, videoId) {
  if (isPresaleOpened(uid) || isVipActive(uid)) return true;
  return Boolean(getUser(uid).unlocks[videoId] || getUser(uid).dramaUnlocks[videoId]);
}

function spendCoinsForVideo(uid, videoId, info = {}) {
  if (isPresaleOpened(uid) || isVipActive(uid)) return true;
  const user = getUser(uid);
  if (user.unlocks[videoId]) return true;
  const price = VIDEO_PRICE_COINS;
  const wallet = user.wallet;
  if (Number(wallet.amount || 0) < price) return false;
  wallet.amount = Number(wallet.amount || 0) - price;
  wallet.fruitCoin = Math.max(0, Number(wallet.fruitCoin || 0) - price);
  wallet.consumption = Number(wallet.consumption || 0) + price;
  const now = new Date().toISOString();
  user.unlocks[videoId] = {
    videoId, price, title: info.title || '', cover: info.cover || '',
    coverThumb: info.coverThumb || '', playTime: Number(info.playTime || 0), unlockedAt: now,
  };
  user.transactions.unshift({ type: 'watch', videoId, coins: -price, money: 0, at: now });
  if (user.transactions.length > 200) user.transactions.length = 200;
  saveAppState();
  completeGrowthTask(uid, (task) => task.title.includes('解锁'));
  return true;
}

const mediaContentCache = new Map();

function isDramaCardActive(uid) {
  return isPresaleOpened(uid) || isVipActive(uid);
}

function isDramaContentUnlocked(uid, contentId) {
  if (!contentId) return false;
  if (isDramaCardActive(uid)) return true;
  return Boolean(getUser(uid).dramaUnlocks[contentId]);
}

function spendCoinsForDrama(uid, contentId, mediaId, info = {}) {
  if (!contentId) return false;
  if (isDramaCardActive(uid)) return true;
  const user = getUser(uid);
  const existing = user.dramaUnlocks[contentId];
  if (existing) return true;
  const paywall = info && typeof info.paywall === 'object' && info.paywall ? info.paywall : {};
  const rawPrice = info.price != null ? info.price : (paywall.unlockCoin != null ? paywall.unlockCoin : 0);
  const price = info.isFree ? 0 : Math.max(0, Number(rawPrice || 0));
  const wallet = user.wallet;
  if (Number(wallet.amount || 0) < price) return false;
  wallet.amount = Number(wallet.amount || 0) - price;
  wallet.fruitCoin = Math.max(0, Number(wallet.fruitCoin || 0) - price);
  wallet.consumption = Number(wallet.consumption || 0) + price;
  const now = new Date().toISOString();
  user.dramaUnlocks[contentId] = {
    contentId,
    mediaId: mediaId || info.mediaId || '',
    episodeNumber: Number(info.episodeNumber || 0),
    title: info.name || info.title || '',
    cover: info.cover || '',
    playTime: Number(info.playTime || 0),
    price,
    videoUrl: info.videoUrl || info.previewVideoUrl || '',
    h265Url: info.h265Url || info.previewH265Url || '',
    unlockedAt: now,
  };
  if (!user.mediaBuys || typeof user.mediaBuys !== 'object' || Array.isArray(user.mediaBuys)) user.mediaBuys = {};
  const buyKey = String(mediaId || contentId);
  user.mediaBuys[buyKey] = {
    ...(user.mediaBuys[buyKey] && typeof user.mediaBuys[buyKey] === 'object' ? user.mediaBuys[buyKey] : {}),
    id: buyKey,
    mediaId: buyKey,
    contentId,
    title: info.name || info.title || '',
    name: info.name || info.title || '',
    cover: info.cover || '',
    coverThumb: info.coverThumb || info.cover || '',
    playTime: Number(info.playTime || 0),
    showType: info.showType !== undefined ? info.showType : info.mediaType,
    mediaType: info.mediaType !== undefined ? info.mediaType : info.showType,
    episodeNumber: Number(info.episodeNumber || 0),
    unlockedAt: now,
  };
  user.transactions.unshift({ type: 'drama_watch', contentId, mediaId: mediaId || '', coins: -price, money: 0, at: now });
  if (user.transactions.length > 200) user.transactions.length = 200;
  saveAppState();
  completeGrowthTask(uid, (task) => task.title.includes('解锁'));
  return true;
}

function applyDramaContentEntitlement(item, uid) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return item;
  if (typeof item.canPlay !== 'boolean' || typeof item.hasBuy !== 'boolean' || !item.mediaId || !item.id) return item;
  const cardActive = isDramaCardActive(uid);
  const unlocked = isDramaContentUnlocked(uid, item.id);
  const stored = (unlocked && getUser(uid).dramaUnlocks[item.id]) || {};
  const source = String(item.videoUrl || item.previewVideoUrl || stored.videoUrl || stored.h265Url || '').trim();
  if (unlocked && source) {
    if (cardActive) item.hasDramaCard = true;
    item.hasBuy = true;
    item.canPlay = true;
    const localUrl = localPlaybackUrl(item.id, uid);
    item.videoUrl = localUrl;
    if (item.h265Url || item.previewH265Url || stored.h265Url) item.h265Url = localUrl;
    if (item.previewVideoUrl) item.previewVideoUrl = localUrl;
    if (item.paywall) item.paywall = null;
    return item;
  }
  if (!unlocked && item.previewVideoUrl) item.previewVideoUrl = localPlaybackUrl(item.id, uid);
  return item;
}

function rewriteDramaPayload(value, uid = DEFAULT_UID) {
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) rewriteDramaPayload(value[i], uid);
    return value;
  }
  if (!value || typeof value !== 'object') return value;
  if (Object.prototype.hasOwnProperty.call(value, 'hasDramaCard') && Object.prototype.hasOwnProperty.call(value, 'totalEpisode')) {
    if (isDramaCardActive(uid)) {
      value.hasDramaCard = true;
      if (value.mediaStatus && typeof value.mediaStatus === 'object') value.mediaStatus.hasPaid = true;
    }
  }
  if (typeof value.canPlay === 'boolean' && typeof value.hasBuy === 'boolean' && value.mediaId && value.id) {
    applyDramaContentEntitlement(value, uid);
  }
  for (const key of Object.keys(value)) {
    if (value[key] && typeof value[key] === 'object') rewriteDramaPayload(value[key], uid);
  }
  return value;
}

function syncDownloadWallet(uid = DEFAULT_UID) {
  const user = getUser(uid);
  const wallet = user.wallet;
  const today = localDateKey();
  const vip = isVipActive(uid);
  if (!wallet.downloadDay || wallet.downloadDay !== today) {
    wallet.downloadDay = today;
    wallet.downloadRemain = vip ? 99999 : 0;
    wallet.downloadTodayCount = 0;
    wallet.downloadVip = vip;
  }
  if (vip && wallet.downloadVip !== true) {
    wallet.downloadRemain = Math.max(Number(wallet.downloadRemain || 0), 99999);
    wallet.downloadVip = true;
  }
  if (!vip) wallet.downloadVip = false;
  wallet.downloadCount = Math.max(0, Number(wallet.downloadCount || 0));
  wallet.downloadTodayCount = Math.max(0, Number(wallet.downloadTodayCount || 0));
  return wallet;
}


const RECHARGE_PACKAGES = [
  { id: 'local-pkg-6', amount: 60, money: 600, typeName: '6元', couponDesc: '', giveVipDays: 0, louFengUnlockTimes: 0, giveGold: 0, giveFruitCoin: 0 },
  { id: 'local-pkg-30', amount: 300, money: 3000, typeName: '30元', couponDesc: '', giveVipDays: 0, louFengUnlockTimes: 0, giveGold: 0, giveFruitCoin: 0 },
  { id: 'local-pkg-50', amount: 500, money: 5000, typeName: '50元', couponDesc: '赠送50金币', giveVipDays: 0, louFengUnlockTimes: 0, giveGold: 50, giveFruitCoin: 0 },
  { id: 'local-pkg-100', amount: 1000, money: 10000, typeName: '100元', couponDesc: '赠送150金币', giveVipDays: 0, louFengUnlockTimes: 0, giveGold: 150, giveFruitCoin: 0 },
].map((pkg) => ({
  ...pkg,
  rchgType: [{ type: 'alipay', typeName: '模拟支付（立即到账）', typeDesc: '测试充值通道', recommend: true, channel: 'alipay' }],
}));

function findRechargePackage(value) {
  const text = (() => { try { return JSON.stringify(value); } catch { return ''; } })();
  for (const pkg of RECHARGE_PACKAGES) {
    if (text.includes(pkg.id)) return pkg;
  }
  if (value && typeof value === 'object') {
    for (const key of ['packageId', 'packageID', 'currencyID', 'currencyId', 'productID', 'productId', 'id']) {
      const val = value[key];
      if (typeof val === 'string') {
        const found = RECHARGE_PACKAGES.find((pkg) => pkg.id === val || String(pkg.amount) === val || String(pkg.money) === val);
        if (found) return found;
      }
    }
    for (const key of ['amount', 'money']) {
      if (typeof value[key] === 'number') {
        const found = RECHARGE_PACKAGES.find((pkg) => pkg.amount === value[key] || pkg.money === value[key]);
        if (found) return found;
      }
    }
  }
  return null;
}

function findVideoId(value) {
  if (typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value)) return value;
  if (Array.isArray(value)) {
    for (const item of value) { const found = findVideoId(item); if (found) return found; }
  } else if (value && typeof value === 'object') {
    for (const key of ['videoID', 'videoId', 'vidID', 'vidId', 'vid', 'id']) {
      const found = findVideoId(value[key]);
      if (found) return found;
    }
    for (const item of Object.values(value)) { const found = findVideoId(item); if (found) return found; }
  }
  return '';
}

function signPlaybackAccess(uid, videoId, ttlMs = 12 * 60 * 60 * 1000) {
  const exp = Math.floor((Date.now() + ttlMs) / 1000);
  const sig = crypto.createHmac('sha256', KEY_TICKET_SECRET).update(`play:${uid}:${videoId}:${exp}`).digest('hex').slice(0, 32);
  return `${exp}.${sig}`;
}

function verifyPlaybackAccess(uid, videoId, token) {
  const cleanUid = Number(uid || 0);
  const cleanVid = String(videoId || '');
  if (!cleanUid || !cleanVid) return false;
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return false;
  const exp = Number(parts[0]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = crypto.createHmac('sha256', KEY_TICKET_SECRET).update(`play:${cleanUid}:${cleanVid}:${exp}`).digest('hex').slice(0, 32);
  const a = Buffer.from(parts[1]);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  try { return crypto.timingSafeEqual(a, b); } catch { return false; }
}

function localPlaybackUrl(videoId, uid = DEFAULT_UID) {
  const cleanUid = Number(uid || DEFAULT_UID);
  return `${LOCAL_PUBLIC_BASE}/api/app/vid/m3u8/v/${encodeURIComponent(videoId)}.m3u8?uid=${encodeURIComponent(cleanUid)}&pt=${encodeURIComponent(signPlaybackAccess(cleanUid, videoId))}`;
}

function withLocalPlayback(video, uid = DEFAULT_UID) {
  const url = localPlaybackUrl(video.id, uid);
  const paid = isVideoUnlocked(uid, video.id);
  const freeTime = Math.max(1, Math.min(15, Number(video.freeTime || 15)));
  return socialApplyVideo({
    ...video,
    sourceURL: url,
    h265Url: url,
    previewURL: url,
    downloadUrl: url,
    h265DownloadUrl: url,
    m3u8: url,
    m3u8Url: url,
    downloadAllow: 1,
    coins: VIDEO_PRICE_COINS,
    originCoins: VIDEO_PRICE_COINS,
    discountAreaPrice: 0,
    freeTime,
    vidStatus: { ...(video.vidStatus || {}), hasPaid: paid },
    watch: { ...(video.watch || {}), isWatch: paid, isFreeWatch: false },
  }, uid);
}

function socialUser(uid = DEFAULT_UID) {
  return getUser(uid);
}

function socialBodyIds(body) {
  const ids = [];
  const add = (v) => {
    if (v == null) return;
    if (Array.isArray(v)) { v.forEach(add); return; }
    if (typeof v === 'object') {
      for (const key of ['id', 'ID', 'objID', 'objId', 'videoID', 'videoId', 'contentID', 'contentId', 'cmtId']) {
        if (v[key] != null && typeof v[key] !== 'object' && String(v[key])) add(v[key]);
      }
      return;
    }
    const text = String(v).trim();
    if (text) ids.push(text);
  };
  if (body && typeof body === 'object') {
    const commentTarget = body.cmtId || body.commentID || body.commentId || body.replyID || body.replyId;
    if (commentTarget) {
      add(commentTarget);
      return [...new Set(ids)];
    }
    for (const key of ['objIDs', 'objIds', 'ids', 'videoIDs', 'videoIds']) add(body[key]);
    if (!ids.length) {
      for (const key of ['videoID', 'videoId', 'videoID ', 'contentID', 'contentId', 'objID', 'objId', 'postID', 'postId', 'id', 'vid', 'targetID', 'targetId']) add(body[key]);
    }
  }
  return [...new Set(ids)];
}

function socialBodyId(body) {
  const ids = socialBodyIds(body);
  return ids[0] || '';
}

function socialReadBodyText(request, limit = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    request.on('data', (chunk) => {
      total += chunk.length;
      if (total > limit) { reject(new Error('body too large')); request.destroy(); return; }
      chunks.push(chunk);
    });
    request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    request.on('error', reject);
  });
}

function socialParseMultipart(raw, contentType) {
  const match = String(contentType || '').match(/boundary=([^;]+)/i);
  if (!match) return {};
  const boundary = match[1].replace(/^"|"$/g, '');
  const fields = {};
  for (const part of raw.split(`--${boundary}`)) {
    const idx = part.indexOf('\r\n\r\n');
    if (idx < 0) continue;
    const head = part.slice(0, idx);
    const value = part.slice(idx + 4).replace(/\r\n$/, '');
    const nameMatch = head.match(/name="([^"]+)"/i);
    if (!nameMatch) continue;
    if (/filename="/i.test(head)) {
      const filename = (head.match(/filename="([^"]*)"/i) || [])[1] || '';
      if (filename && !fields.filename) fields.filename = filename;
      continue;
    }
    fields[nameMatch[1]] = value;
  }
  return fields;
}

function socialReadBodyBuffer(request, limit = 20 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    request.on('data', (chunk) => {
      total += chunk.length;
      if (total > limit) { reject(new Error('body too large')); request.destroy(); return; }
      chunks.push(chunk);
    });
    request.on('end', () => resolve(Buffer.concat(chunks)));
    request.on('error', reject);
  });
}

function socialUploadDir() {
  const dir = STATE_DIR ? path.join(STATE_DIR, 'uploads') : path.join(__dirname, 'media', 'uploads');
  try { fs.mkdirSync(dir, { recursive: true }); } catch {}
  return dir;
}

const uploadRateMap = new Map();
const UPLOAD_ALLOWED_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4']);
function detectUploadExt(buffer) {
  if (!buffer || buffer.length < 12) return '';
  if (buffer[0] === 0xFF && buffer[1] === 0xD8 && buffer[2] === 0xFF) return 'jpg';
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) return 'png';
  if (buffer.subarray(0, 4).toString('ascii') === 'GIF8') return 'gif';
  if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp';
  if (buffer.length >= 12 && buffer.subarray(4, 8).toString('ascii') === 'ftyp') return 'mp4';
  return '';
}
function checkUploadPolicy(uid, dir, size) {
  const cleanUid = Number(uid || 0);
  if (!cleanUid) throw new Error('未登录');
  const now = Date.now();
  const key = String(cleanUid);
  let rec = uploadRateMap.get(key);
  if (!rec || now - rec.start > 10 * 60 * 1000) rec = { start: now, count: 0 };
  if (rec.count >= 30) throw new Error('上传过于频繁，请稍后再试');
  let files = 0;
  let bytes = 0;
  try {
    for (const name of fs.readdirSync(dir)) {
      if (!name.startsWith(`${cleanUid}u`)) continue;
      files += 1;
      try { bytes += fs.statSync(path.join(dir, name)).size; } catch {}
    }
  } catch {}
  if (files >= 200 || bytes + size > 200 * 1024 * 1024) throw new Error('上传空间已满');
  rec.count += 1;
  uploadRateMap.set(key, rec);
}

function socialSaveUpload(raw, contentType, uid = 0) {
  const match = String(contentType || '').match(/boundary=([^;]+)/i);
  let fileBuffer = null;
  let filename = '';
  let mime = 'application/octet-stream';
  if (match) {
    const boundary = Buffer.from(`--${match[1].replace(/^"|"$/g, '')}`);
    let start = raw.indexOf(boundary);
    while (start >= 0) {
      const next = raw.indexOf(boundary, start + boundary.length);
      if (next < 0) break;
      const part = raw.subarray(start + boundary.length + 2, next);
      const headerEnd = part.indexOf(Buffer.from('\r\n\r\n'));
      if (headerEnd >= 0) {
        const head = part.subarray(0, headerEnd).toString('utf8');
        const body = part.subarray(headerEnd + 4, Math.max(headerEnd + 4, part.length - 2));
        const nameMatch = head.match(/name="([^"]+)"/i);
        const fileMatch = head.match(/filename="([^"]*)"/i);
        const typeMatch = head.match(/content-type:\s*([^\r\n]+)/i);
        if (nameMatch && (fileMatch || nameMatch[1] === 'upload' || nameMatch[1] === 'file' || nameMatch[1] === 'package')) {
          if (body.length > 0 && (!fileBuffer || nameMatch[1] === 'upload')) {
            fileBuffer = body;
            filename = fileMatch ? fileMatch[1] : '';
            mime = typeMatch ? typeMatch[1].trim() : mime;
          }
        }
      }
      start = next;
    }
  }
  if (!fileBuffer) fileBuffer = raw;
  if (!fileBuffer || !fileBuffer.length || fileBuffer.length > 20 * 1024 * 1024) throw new Error('文件大小无效');
  const extMap = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4' };
  const byName = ((filename.match(/\.([A-Za-z0-9]+)$/) || [])[1] || '').toLowerCase();
  const byMime = String(extMap[String(mime || '').toLowerCase().split(';')[0].trim()] || '').toLowerCase();
  let ext = detectUploadExt(fileBuffer);
  if (!UPLOAD_ALLOWED_EXT.has(ext)) ext = UPLOAD_ALLOWED_EXT.has(byMime) ? byMime : (UPLOAD_ALLOWED_EXT.has(byName) ? byName : '');
  if (!ext) throw new Error('仅支持 jpg/jpeg/png/webp/gif/mp4 文件');
  const dir = socialUploadDir();
  checkUploadPolicy(uid, dir, fileBuffer.length);
  const cleanUid = Number(uid || 0);
  const name = `${cleanUid}u${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}.${ext}`;
  fs.writeFileSync(path.join(dir, name), fileBuffer);
  return { name, mime, size: fileBuffer.length, url: `${LOCAL_PUBLIC_BASE}/media/uploads/${name}` };
}


function socialNormalizeList(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => (typeof v === 'string' ? v : (v && (v.url || v.src || v.imageUrl || v.path)) || '')).filter(Boolean);
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return socialNormalizeList(parsed);
    } catch {}
    return value.split(/[,\n]/).map((v) => v.trim()).filter(Boolean);
  }
  return [];
}

function socialNormalizeTags(value) {
  return socialNormalizeList(value);
}

function socialLocalPost(post) {
  return (appState.socialPosts || []).find((item) => item && item.id === post);
}

function socialGetAuthor(uid, fallback) {
  const user = socialUser(uid);
  const name = (user.profile && user.profile.name) || fallback || '本地用户';
  const portrait = (user.profile && user.profile.portrait) || '';
  return { uid: Number(uid), name, portrait };
}

function socialLocalPostVideo(post, viewerUid = DEFAULT_UID) {
  const viewer = socialUser(viewerUid);
  const liked = Boolean(viewer.likes[post.id]);
  const collected = Boolean(viewer.collects[post.id]);
  const author = socialGetAuthor(post.uid, post.authorName);
  const images = Array.isArray(post.images) ? post.images : [];
  const base = HOME_VIDEOS[0] || {};
  const followed = Boolean(viewer.follows[String(post.uid)]);
  const video = {
    ...base,
    id: post.id,
    newsType: post.newsType || 'SP',
    title: post.title || (post.content || '').slice(0, 24) || '新帖子',
    content: post.content || '',
    tags: post.tags || [],
    sourceURL: post.videoUrl || '',
    h265Url: post.videoUrl || '',
    previewURL: post.videoUrl || '',
    cover: post.cover || images[0] || '',
    coverThumb: post.cover || images[0] || '',
    images,
    imageList: images,
    picList: images,
    seriesCover: images,
    playTime: 0,
    playCount: Number(post.playCount || 0),
    likeCount: Number(post.likeCount || 0) + (liked ? 1 : 0),
    commentCount: Number(post.commentCount || 0),
    collectCount: Number(post.collectCount || 0) + (collected ? 1 : 0),
    shareCount: 0,
    coins: 0,
    originCoins: 0,
    status: 1,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt || post.createdAt,
    reviewAt: post.createdAt,
    publisher: {
      ...(base.publisher || {}),
      uid: Number(post.uid),
      id: String(post.uid),
      name: author.name,
      portrait: author.portrait,
      hasFollowed: followed,
      follows: Number(author.uid === viewerUid ? (viewer.follows ? Object.keys(viewer.follows).length : 0) : 0),
    },
    vidStatus: { ...(base.vidStatus || {}), hasPaid: true, hasLiked: liked, hasCollected: collected, hasDisliked: false },
    watch: { watchCount: 0, isWatch: true, isFreeWatch: true },
    isTopping: false,
    isRecommend: true,
    isChoosen: true,
    isFollow: followed,
    isLiked: liked,
    isCollected: collected,
  };
  return video;
}

function socialApplyVideo(video, uid = DEFAULT_UID) {
  if (!video || typeof video !== 'object' || !video.id) return video;
  const id = String(video.id);
  const viewer = socialUser(uid);
  const post = socialLocalPost(id);
  const liked = Boolean(viewer.likes[id]);
  const collected = Boolean(viewer.collects[id]);
  const publisher = video.publisher && typeof video.publisher === 'object' ? video.publisher : null;
  const publisherUid = publisher && publisher.uid != null ? String(publisher.uid) : '';
  const followed = publisherUid ? Boolean(viewer.follows[publisherUid]) : Boolean(viewer.follows[id]);
  video.vidStatus = { ...(video.vidStatus || {}), hasLiked: liked, hasCollected: collected, hasDisliked: Boolean(video.vidStatus && video.vidStatus.hasDisliked) };
  if (publisher) publisher.hasFollowed = followed;
  video.isFollow = followed;
  video.isLiked = liked;
  video.isCollected = collected;
  if (post) {
    video.likeCount = Number(post.likeCount || 0) + (liked ? 1 : 0);
    video.collectCount = Number(post.collectCount || 0) + (collected ? 1 : 0);
    video.commentCount = Number(post.commentCount || 0);
    video.images = Array.isArray(post.images) ? post.images : (video.images || []);
    video.imageList = video.images;
    video.picList = video.images;
  } else {
    const baseLikes = Number(video.likeCount || 0);
    const baseCollects = Number(video.collectCount || 0);
    if (!video._socialBaseLikes) video._socialBaseLikes = baseLikes;
    if (!video._socialBaseCollects) video._socialBaseCollects = baseCollects;
    video.likeCount = Number(video._socialBaseLikes) + (liked ? 1 : 0);
    video.collectCount = Number(video._socialBaseCollects) + (collected ? 1 : 0);
  }
  return video;
}

function socialRewritePayload(value, uid = DEFAULT_UID, depth = 0) {
  if (!value || depth > 6) return value;
  if (Array.isArray(value)) {
    value.forEach((item) => socialRewritePayload(item, uid, depth + 1));
    return value;
  }
  if (typeof value !== 'object') return value;
  if (typeof value.id === 'string' && (value.vidStatus || value.publisher || value.newsType || value.sourceURL)) {
    socialApplyVideo(value, uid);
  }
  for (const key of Object.keys(value)) {
    const child = value[key];
    if (child && typeof child === 'object') socialRewritePayload(child, uid, depth + 1);
  }
  return value;
}

function isPlayableVideoObject(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
  if (typeof item.id !== 'string' || !item.id || String(item.id).startsWith('local-video')) return false;
  if (item.mediaType || item.videoUrl || item.previewVideoUrl) return false;
  if (item.newsType === 'IMG') return false;
  if (item.newsType === 'SP') return true;
  if (typeof item.sourceURL === 'string' && item.sourceURL) return true;
  if (typeof item.h265Url === 'string' && item.h265Url) return true;
  return false;
}

function rewriteContentVideos(value, uid = DEFAULT_UID, depth = 0) {
  if (!value || typeof value !== 'object' || depth > 8) return value;
  if (Array.isArray(value)) {
    for (let i = value.length - 1; i >= 0; i -= 1) {
      const item = value[i];
      if (item && typeof item === 'object' && !Array.isArray(item) && item.id && isBadPlaybackVideo(item.id)) {
        value.splice(i, 1);
      }
    }
    for (let i = 0; i < value.length; i += 1) {
      const item = value[i];
      if (isPlayableVideoObject(item)) {
        try { Object.assign(item, withLocalPlayback(item, uid)); } catch {}
        continue;
      }
      rewriteContentVideos(item, uid, depth + 1);
    }
    return value;
  }
  if (isPlayableVideoObject(value)) {
    try { Object.assign(value, withLocalPlayback(value, uid)); } catch {}
  }
  for (const key of Object.keys(value)) {
    const child = value[key];
    if (/^\d+$/.test(key) && child && typeof child === 'object' && !Array.isArray(child) && child.id && isBadPlaybackVideo(child.id)) {
      delete value[key];
      continue;
    }
    if (child && typeof child === 'object') rewriteContentVideos(child, uid, depth + 1);
  }
  return value;
}

function isCommentLikeId(id) {
  const s = String(id || '');
  if (/^c\d{10,}$/.test(s)) return true;
  return (appState.socialComments || []).some((c) => c && String(c.id) === s);
}

function socialCommentView(item, viewerUid = DEFAULT_UID) {
  const viewer = socialUser(viewerUid);
  const liked = Boolean((viewer.commentLikes && viewer.commentLikes[item.id]) || (viewer.likes && viewer.likes[item.id] && isCommentLikeId(item.id)));
  const replies = (appState.socialComments || []).filter((c) => c && String(c.parentId || '') === String(item.id));
  return {
    id: item.id,
    cmtId: item.id,
    cid: item.id,
    commentID: item.id,
    contentID: item.contentId,
    contentId: item.contentId,
    uid: Number(item.uid),
    name: item.name || '本地用户',
    portrait: item.portrait || '',
    content: item.content,
    text: item.content,
    likeCount: Number(item.likeCount || 0) + (liked ? 1 : 0),
    isLike: liked,
    hasLiked: liked,
    isAuthor: String(item.uid) === String(viewerUid),
    createdAt: item.createdAt,
    updatedAt: item.updatedAt || item.createdAt,
    parentId: item.parentId || '',
    parentID: item.parentId || '',
    fstID: item.parentId || '',
    quoteID: item.parentId || '',
    quoteType: Number(item.quoteType || 0),
    quoteImg: item.quoteImg || '',
    quoteTitle: item.quoteTitle || '',
    replyCount: replies.length,
    replyList: replies.map((reply) => socialCommentView(reply, viewerUid)),
    replies: replies.map((reply) => socialCommentView(reply, viewerUid)),
  };
}

function socialListComments(contentId, parentId, viewerUid = DEFAULT_UID) {
  const all = (appState.socialComments || []).filter((c) => c && (!contentId || String(c.contentId || '') === String(contentId)));
  if (parentId) {
    const direct = all.filter((c) => String(c.parentId || '') === String(parentId));
    const childIds = new Set(direct.map((c) => c.id));
    const nested = all.filter((c) => !childIds.has(c.id) && String(c.parentId || '') && all.some((p) => p.id === String(c.parentId) && String(p.parentId || '') === String(parentId)));
    return [...direct, ...nested].map((c) => socialCommentView(c, viewerUid));
  }
  return all.filter((c) => !c.parentId).map((c) => socialCommentView(c, viewerUid));
}

function socialRecordComment(uid, body) {
  const text = String((body && (body.content || body.text || body.comment || body.message || body.msg)) || '').trim().slice(0, 500);
  if (!text) return null;
  const contentId = String((body && (body.contentID || body.contentId || body.videoID || body.videoId || body.id || body.postID || body.postId)) || '').slice(0, 128);
  const parentId = String((body && (body.quoteID || body.quoteId || body.parentID || body.parentId || body.replyTo || body.fstID)) || '').slice(0, 128);
  const now = new Date().toISOString();
  const author = socialGetAuthor(uid);
  const item = {
    id: `c${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    contentId,
    parentId,
    uid: Number(uid),
    name: author.name,
    portrait: author.portrait,
    content: text,
    quoteType: Number((body && body.quoteType) || 0),
    quoteImg: String((body && body.quoteImg) || '').slice(0, 500),
    quoteTitle: String((body && body.quoteTitle) || '').slice(0, 200),
    likeCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  if (!Array.isArray(appState.socialComments)) appState.socialComments = [];
  appState.socialComments.unshift(item);
  if (!parentId) {
    const post = socialLocalPost(contentId);
    if (post) post.commentCount = Number(post.commentCount || 0) + 1;
  }
  saveAppState();
  completeGrowthTask(uid, (task) => task.title.includes('评论'));
  return item;
}

function socialLocalPostCreate(uid, rawBody) {
  let body = rawBody && typeof rawBody === 'object' ? rawBody : {};
  if (typeof body.actor === 'string') {
    try { const actor = JSON.parse(body.actor); if (actor && typeof actor === 'object') body = { ...actor, ...body }; } catch {}
  }
  const title = String(body.title || body.name || body.content || body.text || body.desc || '我的帖子').slice(0, 120);
  const content = String(body.content || body.text || body.desc || body.description || body.summary || '').slice(0, 2000);
  const images = socialNormalizeList(body.images || body.imageList || body.picList || body.pics || body.coverList).slice(0, 9);
  const sourceID = String(body.sourceID || body.sourceId || '').slice(0, 128);
  const cover = String(body.cover || body.coverURL || body.coverUrl || body.coverThumb || images[0] || sourceID || '').slice(0, 1000);
  const tags = socialNormalizeTags(body.tags || body.tagNames || body.tagList || body.tagName).slice(0, 10);
  const videoUrl = String(body.videoUrl || body.videoURL || body.sourceURL || body.url || '').slice(0, 1000);
  const author = socialGetAuthor(uid, body.name);
  const now = new Date().toISOString();
  const post = {
    id: `p${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    uid: Number(uid),
    title,
    content,
    images,
    cover,
    tags,
    videoUrl,
    newsType: String(body.newsType || (images.length && !videoUrl ? 'IMG' : 'SP')),
    authorName: author.name,
    likeCount: 0,
    collectCount: 0,
    commentCount: 0,
    playCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  if (!Array.isArray(appState.socialPosts)) appState.socialPosts = [];
  appState.socialPosts.unshift(post);
  saveAppState();
  completeGrowthTask(uid, (task) => task.title.includes('帖子'));
  return post;
}

function socialResolveVideo(videoId, uid = DEFAULT_UID) {
  const id = String(videoId || '');
  if (!id) return null;
  const post = socialLocalPost(id);
  if (post) return socialLocalPostVideo(post, uid);
  const cached = videoInfoCache.get(id);
  if (cached && cached.data) return withLocalPlayback({ ...cached.data }, uid);
  const cachedPlayback = playbackInfoCache.get(id);
  if (cachedPlayback) return socialApplyVideo({ ...cachedPlayback }, uid);
  const home = HOME_VIDEOS.find((item) => item.id === id);
  if (home) return String(home.id).startsWith('local-video') ? socialApplyVideo({ ...home }, uid) : withLocalPlayback({ ...home }, uid);
  return socialApplyVideo({ id, title: '已保存内容', cover: '', coverThumb: '', playTime: 0, vidStatus: {} }, uid);
}

async function socialResolveVideoForList(videoId, uid = DEFAULT_UID) {
  const resolved = socialResolveVideo(videoId, uid);
  if (!resolved) return resolved;
  const placeholder = resolved.title === '已保存内容' && !resolved.cover && !socialLocalPost(videoId);
  if (!placeholder || !readOfficialToken()) return resolved;
  try {
    const info = await fetchVideoInfo(String(videoId));
    if (info && info.id) return withLocalPlayback({ ...info }, uid);
  } catch {}
  return resolved;
}

function socialUserView(uid, viewerUid) {
  const user = socialUser(uid);
  const viewer = socialUser(viewerUid);
  const profile = user.profile || {};
  return {
    uid: Number(uid),
    id: String(uid),
    name: profile.name || '本地用户',
    portrait: profile.portrait || '',
    summary: profile.summary || '',
    sex: profile.sex || 0,
    fans: Object.values((appState.users || {})).reduce((n, u) => n + (u && u.follows && u.follows[String(uid)] ? 1 : 0), 0),
    follows: Object.keys(user.follows || {}).length,
    hasFollowed: Boolean(viewer.follows && viewer.follows[String(uid)]),
    isFollow: Boolean(viewer.follows && viewer.follows[String(uid)]),
  };
}


function signPlaybackTicket(uid, videoId, mode) {
  return crypto.createHmac('sha256', KEY_TICKET_SECRET).update(`${uid}:${videoId}:${mode}`).digest('hex').slice(0, 32);
}

function verifyPlaybackTicket(searchParams) {
  const uid = Number(searchParams.get('uid') || 0);
  const videoId = searchParams.get('vid') || '';
  const mode = searchParams.get('mode') || '';
  const ticket = searchParams.get('ticket') || '';
  if (!uid || !videoId || !['full', 'preview'].includes(mode)) return false;
  const expected = signPlaybackTicket(uid, videoId, mode);
  if (ticket.length !== expected.length) return false;
  try {
    if (!crypto.timingSafeEqual(Buffer.from(ticket), Buffer.from(expected))) return false;
  } catch {
    return false;
  }
  if (mode === 'full' && !isVideoUnlocked(uid, videoId)) return false;
  return true;
}

function keyTypeFromPlaylist(text) {
  const originalKeyLine = text.split(/\r?\n/).find((line) => line.startsWith('#EXT-X-KEY:')) || '';
  if (originalKeyLine.includes('/m3u8sec')) return 'm3u8sec';
  if (originalKeyLine.includes('/lsjsec')) return 'lsjsec';
  return 'sec';
}


function parseSegmentPlan(videoId, text, freeTime) {
  const lines = text.split(/\r?\n/);
  const originalKeyLine = lines.find((line) => line.startsWith('#EXT-X-KEY:')) || '';
  const keyType = originalKeyLine.includes('/m3u8sec') ? 'm3u8sec' : (originalKeyLine.includes('/lsjsec') ? 'lsjsec' : 'sec');
  const ivMatch = originalKeyLine.match(/IV=0x([0-9a-fA-F]+)/);
  const explicitIv = ivMatch ? Buffer.from(ivMatch[1].padStart(32, '0').slice(-32), 'hex') : null;
  const seqMatch = text.match(/#EXT-X-MEDIA-SEQUENCE:(\d+)/);
  const mediaSequence = seqMatch ? Number(seqMatch[1]) : 0;
  const urls = lines.filter((line) => /^https?:\/\//.test(line));
  // Precompute the preview cap from durations, never rely on a later playlist request to set it.
  let pendingInf = '';
  let previewCount = 0;
  {
    const maxSeconds = Math.max(1, Math.min(15, Number(freeTime || 15)));
    let accumulated = 0;
    for (const line of lines) {
      if (line.startsWith('#EXTINF:')) pendingInf = line;
      else if (/^https?:\/\//.test(line)) {
        if (!pendingInf) break;
        const dur = parseFloat(pendingInf.slice(8));
        if (!(dur > 0) || accumulated >= maxSeconds) break;
        previewCount += 1;
        accumulated += dur;
        pendingInf = '';
      }
    }
  }
  const plan = { keyType, explicitIv, mediaSequence, urls, previewCount, expiresAt: Date.now() + 10 * 60 * 1000 };
  segmentPlanCache.set(videoId, plan);
  if (segmentPlanCache.size > 200) segmentPlanCache.delete(segmentPlanCache.keys().next().value);
  return plan;
}

function buildPlaylistForAccess(text, info, videoId, uid, mode) {
  const plan = parseSegmentPlan(videoId, text, info && info.freeTime);
  const ticket = signPlaybackTicket(uid, videoId, mode);
  const proxyUrl = (index) => `${LOCAL_PUBLIC_BASE}/api/app/vid/seg/${encodeURIComponent(videoId)}/${index}.ts?uid=${uid}&vid=${encodeURIComponent(videoId)}&mode=${mode}&ticket=${ticket}`;
  const keyUrl = `/api/app/vid/${plan.keyType}?uid=${encodeURIComponent(uid)}&vid=${encodeURIComponent(videoId)}&mode=${mode}&ticket=${ticket}`;
  const localKeyLine = `#EXT-X-KEY:METHOD=AES-128,URI="${keyUrl}",IV=0x00000000000000000000000000000000`;
  const lines = text.split(/\r?\n/);
  const originalKeyLine = lines.find((line) => line.startsWith('#EXT-X-KEY:')) || '';
  if (mode === 'preview') {
    const entries = [];
    let pendingInf = '';
    let index = 0;
    for (const line of lines) {
      if (line.startsWith('#EXTINF:')) {
        pendingInf = line;
      } else if (/^https?:\/\//.test(line)) {
        if (index >= plan.previewCount) break;
        entries.push(pendingInf, proxyUrl(index));
        index += 1;
        pendingInf = '';
      }
    }
    plan.previewCount = index;
    return ['#EXTM3U', '#EXT-X-VERSION:3', '#EXT-X-MEDIA-SEQUENCE:0', '#EXT-X-TARGETDURATION:6', localKeyLine, ...entries, '#EXT-X-ENDLIST', ''].join('\n');
  }
  const directCdnSegments = process.env.HG_DIRECT_CDN_SEGMENTS !== '0'
    && /URI="[^"]*"/.test(originalKeyLine)
    && plan.urls.length > 0
    && plan.urls.every((url) => /^https?:\/\//.test(url));
  const keyLine = directCdnSegments ? originalKeyLine.replace(/URI="[^"]*"/, `URI="${keyUrl}"`) : localKeyLine;
  let index = 0;
  let keyInjected = false;
  const output = lines.map((line) => {
    if (line.startsWith('#EXT-X-KEY:')) {
      keyInjected = true;
      return keyLine;
    }
    if (/^https?:\/\//.test(line)) {
      const current = index++;
      return directCdnSegments ? plan.urls[current] : proxyUrl(current);
    }
    return line;
  }).join('\n');
  if (keyInjected) return output;
  return output.replace(/(#EXT-X-TARGETDURATION:[^\n]*\n)/, `$1${keyLine}\n`);
}

async function fetchOfficialKeyWithRefresh(keyType) {
  let token = readOfficialToken();
  if (!token) {
    if (!officialAccountConfigured()) throw new Error('official token missing');
    token = await refreshOfficialToken('key-missing');
  }
  try {
    return await officialFetch(`/api/app/vid/${keyType}?token=${encodeURIComponent(token)}`, false);
  } catch (error) {
    const message = String((error && error.message) || error || '');
    if (officialAccountConfigured() && (/^official HTTP (401|403)\b/.test(message) || /^official token missing\b/.test(message))) {
      await refreshOfficialToken('key-auth');
      return officialFetch(`/api/app/vid/${keyType}?token=${encodeURIComponent(readOfficialToken())}`, false);
    }
    throw error;
  }
}

async function getSegmentKey(keyType) {
  const cached = keyCache.get(keyType);
  if (cached && cached.expiresAt > Date.now()) return cached.key;
  let key = null;
  if (keyType === 'm3u8sec') {
    try {
      const local = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'));
      if (local.length === 16) key = local;
    } catch {}
  }
  if (!key && (readOfficialToken() || officialAccountConfigured())) {
    try {
      const fetched = await fetchOfficialKeyWithRefresh(keyType);
      if (fetched.length === 16) key = fetched;
    } catch {}
  }
  if (!key && keyType === 'm3u8sec') {
    try {
      const local = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'));
      if (local.length === 16) key = local;
    } catch {}
  }
  if (!key) throw new Error(`key missing: ${keyType}`);
  keyCache.set(keyType, { key, expiresAt: Date.now() + 5 * 60 * 1000 });
  return key;
}

async function resolveSegmentPlan(videoId, uid = 0) {
  let plan = segmentPlanCache.get(videoId);
  if (plan && plan.expiresAt > Date.now() && Number.isInteger(plan.previewCount)) return plan;
  const { raw, info } = await getVideoPlaylistData(videoId, uid);
  plan = parseSegmentPlan(videoId, raw, info && info.freeTime);
  return plan;
}

async function getDecryptedSegment(videoId, index, preparedPlan, uid = 0) {
  const cacheKey = `${videoId}:${index}`;
  const cached = segmentBufferCache.get(cacheKey);
  if (cached) {
    segmentBufferCache.delete(cacheKey);
    segmentBufferCache.set(cacheKey, cached);
    return cached;
  }
  let plan = preparedPlan || segmentPlanCache.get(videoId);
  if (!plan || plan.expiresAt <= Date.now() || !Number.isInteger(plan.previewCount)) {
    const { raw, info } = await getVideoPlaylistData(videoId, uid);
    plan = parseSegmentPlan(videoId, raw, info && info.freeTime);
  }
  if (!plan.urls[index]) throw new Error('segment index out of range');
  let upstreamData;
  try {
    upstreamData = await mediaUpstreamFetch(plan.urls[index], { 'user-agent': 'ExoPlayer', accept: '*/*' });
  } catch (error) {
    if (error && error.statusCode) throw new Error(`segment HTTP ${error.statusCode}`);
    throw error;
  }
  let output = upstreamData;
  if (upstreamData.length > 0 && upstreamData[0] !== 0x47) {
    const key = await getSegmentKey(plan.keyType);
    const iv = plan.explicitIv ? Buffer.from(plan.explicitIv) : Buffer.alloc(16);
    if (!plan.explicitIv) iv.writeBigUInt64BE(BigInt(plan.mediaSequence + index), 8);
    const decipher = crypto.createDecipheriv('aes-128-cbc', key, iv);
    output = Buffer.concat([decipher.update(upstreamData), decipher.final()]);
    if (output.length === 0 || output[0] !== 0x47) throw new Error('decrypted segment invalid');
  }
  const playbackKey = await getSegmentKey(plan.keyType);
  const cipher = crypto.createCipheriv('aes-128-cbc', playbackKey, Buffer.alloc(16));
  output = Buffer.concat([cipher.update(output), cipher.final()]);
  segmentBufferCache.set(cacheKey, output);
  if (segmentBufferCache.size > 48) segmentBufferCache.delete(segmentBufferCache.keys().next().value);
  return output;
}

async function getVideoPlaylistData(videoId, uid = 0) {
  const cached = playbackCache.get(videoId);
  if (cached && cached.expiresAt > Date.now()) return cached;
  const inflight = playbackInflight.get(videoId);
  if (inflight) return inflight;
  const task = (async () => {
    let info = playbackInfoCache.get(videoId);
    if (!info || !info.sourceURL) {
      let official = null;
      try { official = await fetchVideoInfo(videoId); } catch {}
      if ((!official || !official.sourceURL) && readOfficialToken()) {
        try {
          const content = mediaContentCache.get(videoId) || await officialApiJson(`/api/app/media_content/info?id=${encodeURIComponent(videoId)}`);
          const owner = uid && appState.users ? appState.users[String(uid)] : null;
          const stored = (owner && owner.dramaUnlocks && owner.dramaUnlocks[videoId]) || {};
          const source = String((content && (content.videoUrl || content.previewVideoUrl)) || stored.videoUrl || stored.h265Url || '').trim();
          if (source) official = { sourceURL: source, freeTime: 0 };
          if (content && !mediaContentCache.has(videoId)) {
            mediaContentCache.set(videoId, content);
            if (mediaContentCache.size > 300) mediaContentCache.delete(mediaContentCache.keys().next().value);
          }
        } catch {}
      }
      if (!official || !official.sourceURL) throw new Error('official sourceURL missing');
      info = { sourceURL: official.sourceURL, freeTime: official.freeTime };
      playbackInfoCache.set(videoId, info);
      if (playbackInfoCache.size > 300) playbackInfoCache.delete(playbackInfoCache.keys().next().value);
    }
    const fetchPlaylist = async () => {
      let token = readOfficialToken();
      if (!token) {
        if (!officialAccountConfigured()) throw new Error('official token missing');
        token = await refreshOfficialToken('playlist-missing');
      }
      const playlistPath = `/api/app/vid/h5/m3u8/${info.sourceURL}?token=${encodeURIComponent(token)}&c=${encodeURIComponent(OFFICIAL_CDN_HOSTS[0])}`;
      return officialFetch(playlistPath, false);
    };
    const looksLikeAuthText = (text) => /"code"\s*:\s*(401|5009)\b/.test(text)
      || /登录凭证|登录失效|登录已过期/.test(text);
    let raw;
    try {
      raw = await fetchPlaylist();
    } catch (error) {
      const message = String(error && error.message || '');
      if (officialAccountConfigured() && (/^official HTTP (401|403)\b/.test(message) || /^official token missing\b/.test(message))) {
        await refreshOfficialToken('playlist-auth');
        raw = await fetchPlaylist();
      } else {
        if (/official HTTP (400|404|410)/.test(message)) markBadPlaybackVideo(videoId);
        throw error;
      }
    }
    let text = raw.toString('utf8');
    if (looksLikeAuthText(text) && officialAccountConfigured()) {
      await refreshOfficialToken('playlist-auth-text');
      raw = await fetchPlaylist();
      text = raw.toString('utf8');
    }
    console.log('[pl]', videoId, String(info.sourceURL || '').slice(0, 32), raw.length);
    const data = { raw: text, info, expiresAt: Date.now() + 5 * 60 * 1000 };
    playbackCache.set(videoId, data);
    if (playbackCache.size > 200) playbackCache.delete(playbackCache.keys().next().value);
    return data;
  })();
  playbackInflight.set(videoId, task);
  try {
    return await task;
  } finally {
    playbackInflight.delete(videoId);
  }
}

function prefetchPlaylist(videoId, uid = 0) {
  if (!videoId || videoId.startsWith('local-video')) return;
  getVideoPlaylistData(videoId, uid).catch(() => {});
}

function fetchVideoInfo(videoId) {
  if (!videoId || videoId.startsWith('local-video')) return Promise.resolve(null);
  const cached = videoInfoCache.get(videoId);
  if (cached && cached.expiresAt > Date.now()) return Promise.resolve(cached.data);
  const inflight = videoInfoInflight.get(videoId);
  if (inflight) return inflight;
  const task = officialApiJson(`/api/app/vid/info?videoID=${encodeURIComponent(videoId)}&supportH265=true`)
    .then((video) => {
      if (video && video.id && String(video.id) !== String(videoId)) {
        throw new Error('official video id mismatch');
      }
      const hasOfficialMeta = video && (String(video.title || '').trim() || String(video.cover || '').trim() || String(video.coverThumb || '').trim() || Number(video.publisher && video.publisher.uid) > 0);
      if (video && video.id && !hasOfficialMeta) {
        throw new Error('official video not found');
      }
      if (video && video.id) {
        videoInfoCache.set(videoId, { data: video, expiresAt: Date.now() + 5 * 60 * 1000 });
        if (videoInfoCache.size > 300) videoInfoCache.delete(videoInfoCache.keys().next().value);
        if (typeof video.sourceURL === 'string' && video.sourceURL) {
          playbackInfoCache.set(videoId, { sourceURL: video.sourceURL, freeTime: video.freeTime });
          if (playbackInfoCache.size > 300) playbackInfoCache.delete(playbackInfoCache.keys().next().value);
        }
      }
      return video;
    })
    .finally(() => videoInfoInflight.delete(videoId));
  videoInfoInflight.set(videoId, task);
  return task;
}

function prefetchVideo(videoId, uid = 0) {
  fetchVideoInfo(videoId)
    .then(() => prefetchPlaylist(videoId, uid))
    .catch(() => prefetchPlaylist(videoId, uid));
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

const APP_TOKEN_SECRET_ENV = String(process.env.HG_APP_TOKEN_SECRET || '').trim();
const APP_TOKEN_SECRET = APP_TOKEN_SECRET_ENV || crypto.randomBytes(32).toString('hex');
if (!APP_TOKEN_SECRET_ENV) console.warn('[security] HG_APP_TOKEN_SECRET not set; using ephemeral app token secret');
const APP_TOKEN_SECRETS = [APP_TOKEN_SECRET];

function extractAppToken(request, searchParams) {
  const auth = String((request.headers && request.headers.authorization) || '').trim();
  if (auth) return auth.replace(/^Bearer\s+/i, '').trim();
  for (const header of ['x-token', 'token', 'x-access-token', 'webtoken']) {
    const value = String((request.headers && request.headers[header]) || '').trim();
    if (value) return value.replace(/^Bearer\s+/i, '').trim();
  }
  if (searchParams) {
    for (const key of ['token', 'webToken', 'access_token']) {
      const value = String(searchParams.get(key) || '').trim();
      if (value) return value.replace(/^Bearer\s+/i, '').trim();
    }
  }
  const cookie = String((request.headers && request.headers.cookie) || '');
  const match = cookie.match(/(?:^|;\s*)(?:token|webToken)=([^;]+)/);
  if (match) {
    try { return decodeURIComponent(match[1]).replace(/^Bearer\s+/i, '').trim(); } catch { return match[1].trim(); }
  }
  return '';
}

function verifyAppToken(token) {
  const raw = String(token || '').trim();
  const parts = raw.split('.');
  if (parts.length !== 3) return 0;
  for (const secret of APP_TOKEN_SECRETS) {
    const expected = crypto.createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest('base64url');
    const a = Buffer.from(parts[2]);
    const b = Buffer.from(expected);
    if (a.length !== b.length) continue;
    let ok = false;
    try { ok = crypto.timingSafeEqual(a, b); } catch { ok = false; }
    if (!ok) continue;
    try {
      const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
      const uid = Number(payload && payload.uid || 0);
      if (!Number.isFinite(uid) || uid <= 0) return 0;
      const exp = Number(payload && payload.exp);
      if (!Number.isFinite(exp) || exp <= 0 || exp * 1000 <= Date.now()) return 0;
      return uid;
    } catch {
      return 0;
    }
  }
  return 0;
}

function resolveAppAuthUid(request, searchParams) {
  return verifyAppToken(extractAppToken(request, searchParams));
}

function isPublicAppPath(pathname) {
  return pathname === '/api/app/mine/login' || pathname.startsWith('/api/app/ping/');
}

function isTicketMediaPath(pathname) {
  return pathname.startsWith('/api/app/vid/seg/')
    || pathname === '/api/app/vid/sec'
    || pathname === '/api/app/vid/m3u8sec'
    || pathname === '/api/app/vid/lsjsec'
    || /^\/api\/app\/vid\/key\/(sec|m3u8sec)$/.test(pathname)
    || /^\/api\/app\/vid\/m3u8\/v\/[A-Za-z0-9_-]+(?:\.m3u8)?$/.test(pathname);
}

const LOCAL_INTEGRAL_PRODUCTS = [
  { id: '650d1cc714c8d6def93eca97', name: '1天VIP', duration: 1, type: 1, desc: '', img: 'cf230705/image/qo/u3/2sj/2jq/7c6c97377dee927472d7be072e59f21c.png', price: 400 },
  { id: '650d1c7514c8d6def93eca93', name: '7日VIP', duration: 7, type: 1, desc: '', img: 'cf230705/image/1ru/sz/2mz/35/574f76ff948d1bd6ca0f54fd9fcaabca.png', price: 3000 },
  { id: '6617af77a0a97ae2d34a70f8', name: 'AI脱衣', duration: 10, type: 2, desc: '', img: 'cf230705/image/el/93/318/2du/7416b7980e3e76f3183e7be5cc4191ed.png', price: 1000 },
  { id: '6617afd6a0a97ae2d34a70fd', name: 'AI科技（5次）', duration: 10, type: 2, desc: '', img: 'cf230705/image/2rv/ju/18n/19k/bf4517d895b9df476c31ec67a34046d2.png', price: 500 },
  { id: '69845a402e61dcd013e8e253', name: 'AI体验卡1次', duration: 10, type: 2, desc: '', img: 'cf230705/image/2cb/2vs/a0/gv/575db6e40ffffb717d284f60798608f7.png', price: 100 },
  { id: '69845a7d2e61dcd013e8e255', name: '观影券一张', duration: 10, type: 4, desc: '', img: 'cf230705/image/33w/2ih/3d/2pc/5cf687922f4f9c5ac218e7dfc6333d02.png', price: 200 },
  { id: '650d1ca514c8d6def93eca95', name: '30天VIP', duration: 30, type: 1, desc: '', img: 'cf230705/image/2ys/jo/277/qu/8f8bb3f6073a3d790f5e4c892c72570e.png', price: 4000 },
];

const LOCAL_DAILY_TASKS = [
  { id: '6a38b92237d2f2cb678b8924', title: '红包雨', img: 'cf230705/image/fc/1vb/2l2/qg/f06efe733fc36065cff1e3077e0fe765.png', type: 0, desc: '', link: 'https://dkcv081c425jd.cloudfront.net?id=6b182168f6edbcaa6543f2a2&type=hongbaoRain&inner=1&appId=JHA-4002', countdownType: 1, dailyWindow: true },
  { id: '68134a95abf672f142d9b71c', title: '每日广告点击+5积分', img: 'cf230705/image/2gf/1qy/co/34l/be91f7331500a4938665a7c3bda31c66.png', type: 0, desc: '每日广告点击+5积分', link: 'https://dnb7nz40ho1tl.cloudfront.net/?dc=Y291', countdownType: 0 },
  { id: '6815bdf4045fa89161067d92', title: '每日发布评论+5积分', img: 'cf230705/image/3o/1l4/g2/1dc/6ec0c7faa972d29e8604ed7d25c4ea82.png', type: 3, desc: '发布评论获得', link: 'yinseinner://submodule?id=650c14aac8adc51465ea1b26', countdownType: 0 },
  { id: '6815be34045fa89161067d93', title: '每日邀请用户 +20积分', img: 'cf230705/image/9q/1xn/277/2uc/0685d287626e111662511266370144a1.png', type: 1, desc: '邀请好友下载并登录即可获得', link: 'yinseinner://universal_agent', countdownType: 0 },
  { id: '6888c0f4c6656c697fc5ea61', title: '每日解锁一部视频+10积分', img: 'cf230705/image/2de/q7/mu/2dw/9964e93806027402da37890152e4be25.png', type: 7, desc: '金币解锁', link: 'yinseinner://submodule?id=650c14aac8adc51465ea1b26', countdownType: 0 },
  { id: '6815bdaa045fa89161067d91', title: '每日发布帖子 +10积分', img: 'cf230705/image/2qe/2e/2ax/8w/5d83fb7dbb5dbd0ffea8cda8d3d0510c.png', type: 4, desc: '社区发布帖子领取奖励', link: 'yinseinner://Community_module?id=650c153ec8adc51465ea1b4a', countdownType: 0 },
];

const CLIENT_COMPLETABLE_TASK_IDS = new Set([
  '6a38b92237d2f2cb678b8924',
  '68134a95abf672f142d9b71c',
  '6815bd02045fa89161067d8e',
]);

const LOCAL_ONCE_TASKS = [
  { id: '68144470045fa89161067c5f', title: '购买VIP +100积分', img: 'cf230705/image/hl/o1/11n/im/f826b146f65febd8c97d3390799d4ff3.png', type: 0, prizes: null, desc: '购买任意VIP即可获得', link: 'yinseinner://vip_page', countdownType: 0 },
  { id: '6815bd02045fa89161067d8e', title: '下载APP+10积分', img: 'cf230705/image/qp/wu/2ra/uc/077bbc03b06ade0760fbfaaa248f5977.png', type: 2, prizes: null, desc: '下载app获得奖励', link: 'https://dxgifrmf7ic2z.cloudfront.net/?dc=FLRW', countdownType: 0 },
  { id: '6881ecc12c06c8077aabb2cf', title: '绑定手机号+10积分', img: 'cf230705/image/2gf/1qy/co/34l/be91f7331500a4938665a7c3bda31c66.png', type: 1, prizes: null, desc: '绑定手机号+10积分', link: 'yinseinner://binding_page', countdownType: 0 },
  { id: '6888bf14c6656c697fc5ea5e', title: '金币充值+30积分', img: 'cf230705/image/17h/2na/302/25e/58152c8823a6cd15adc1bb39337898e1.png', type: 3, prizes: null, desc: '金币充值+30积分', link: 'yinseinner://wallet_page', countdownType: 0 },
];

const LOCAL_CHECKIN_REWARDS = [
  { prizeType: 1, prizeCount: 10, prizeTitle: '送积分' },
  { prizeType: 2, prizeCount: 50, prizeTitle: '送金币' },
  { prizeType: 1, prizeCount: 20, prizeTitle: '送积分' },
  { prizeType: 2, prizeCount: 100, prizeTitle: '送金币' },
  { prizeType: 1, prizeCount: 30, prizeTitle: '送积分' },
  { prizeType: 2, prizeCount: 200, prizeTitle: '送金币' },
  { prizeType: 2, prizeCount: 500, prizeTitle: '神秘大礼' },
];

function localDateKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

function localYesterdayKey() {
  const d = new Date(Date.now() - 86400000);
  return localDateKey(d);
}

function ensureGrowthState(uid) {
  const user = getUser(uid);
  if (!user.checkin || typeof user.checkin !== 'object') user.checkin = { lastDate: '', streak: 0, total: 0, dates: [], vipClaimDate: '' };
  if (!Array.isArray(user.checkin.dates)) user.checkin.dates = [];
  if (!user.taskState || typeof user.taskState !== 'object') user.taskState = { dailyDate: '', daily: {}, once: {} };
  if (!user.taskState.daily || typeof user.taskState.daily !== 'object') user.taskState.daily = {};
  if (!user.taskState.once || typeof user.taskState.once !== 'object') user.taskState.once = {};
  if (!Array.isArray(user.integralRecords)) user.integralRecords = [];
  if (!Array.isArray(user.exchangeRecords)) user.exchangeRecords = [];
  if (!user.integralItems || typeof user.integralItems !== 'object') user.integralItems = {};
  if (!user.watchCoupons) user.watchCoupons = 0;
  return user;
}

function ensureRedeemCodes() {
  if (!appState.redeemCodes || typeof appState.redeemCodes !== 'object' || Array.isArray(appState.redeemCodes)) {
    appState.redeemCodes = {};
  }
  return appState.redeemCodes;
}

function growthTaskPoints(title) {
  const match = String(title || '').match(/\+(\d+)\s*积分/);
  return match ? Math.max(0, Number(match[1])) : 10;
}

function addIntegralRecord(uid, payload) {
  const user = ensureGrowthState(uid);
  const now = new Date().toISOString();
  const record = {
    id: `ir${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    uid: Number(uid),
    createdAt: now,
    time: now,
    ...payload,
  };
  user.integralRecords.unshift(record);
  if (user.integralRecords.length > 200) user.integralRecords.length = 200;
  return record;
}

function grantIntegral(uid, amount, title = '积分奖励') {
  const user = ensureGrowthState(uid);
  const value = Math.max(0, Number(amount || 0));
  user.wallet.integral = Number(user.wallet.integral || 0) + value;
  return addIntegralRecord(uid, { type: 'income', title, name: title, content: title, integral: value, amount: value, price: value });
}

function grantCoinsLocal(uid, amount, title = '金币奖励') {
  const user = ensureGrowthState(uid);
  const value = Math.max(0, Number(amount || 0));
  user.wallet.amount = Number(user.wallet.amount || 0) + value;
  user.wallet.fruitCoin = Number(user.wallet.fruitCoin || 0) + value;
  user.transactions.unshift({ type: 'reward', title, coins: value, money: 0, at: new Date().toISOString() });
  if (user.transactions.length > 200) user.transactions.length = 200;
  return value;
}

function grantVipDays(uid, days, name = '积分VIP') {
  const vip = getVipState(uid);
  const now = Date.now();
  const count = Math.max(1, Number(days || 1));
  const base = Number(vip.expireAt || 0) > now ? Number(vip.expireAt) : now;
  vip.level = Math.max(1, Number(vip.level || 1));
  vip.name = name || vip.name || 'VIP会员';
  vip.expireAt = base + count * 86400000;
  vip.updatedAt = new Date(now).toISOString();
  return vip;
}

function resetDailyTasks(user, today) {
  if (user.taskState.dailyDate !== today) {
    user.taskState.dailyDate = today;
    user.taskState.daily = {};
  }
}

function completeGrowthTask(uid, predicate) {
  const user = ensureGrowthState(uid);
  const today = localDateKey();
  resetDailyTasks(user, today);
  let changed = false;
  for (const task of LOCAL_DAILY_TASKS) {
    if (!predicate(task, 'daily')) continue;
    if (!user.taskState.daily[task.id]) { user.taskState.daily[task.id] = 1; changed = true; }
  }
  for (const task of LOCAL_ONCE_TASKS) {
    if (!predicate(task, 'once')) continue;
    if (!user.taskState.once[task.id]) { user.taskState.once[task.id] = 1; changed = true; }
  }
  if (changed) saveAppState();
  return changed;
}

function buildGrowthTaskView(uid, task, scope, status) {
  const today = localDateKey();
  const item = {
    ...task,
    status: Number(status || 0),
    startAt: task.dailyWindow ? `${today}T00:00:00+08:00` : '0001-01-01T00:00:00Z',
    endAt: task.dailyWindow ? `${today}T23:59:59+08:00` : '0001-01-01T00:00:00Z',
  };
  if (scope === 'once') item.prizes = task.prizes || null;
  delete item.dailyWindow;
  return item;
}

function getGrowthTaskList(uid) {
  const user = ensureGrowthState(uid);
  const today = localDateKey();
  resetDailyTasks(user, today);
  const dailyTask = LOCAL_DAILY_TASKS.map((task) => buildGrowthTaskView(uid, task, 'daily', user.taskState.daily[task.id] || 0));
  const profile = getUserProfile(uid);
  let onceChanged = false;
  for (const task of LOCAL_ONCE_TASKS) {
    if (!user.taskState.once[task.id]) {
      if (task.title.includes('VIP') && isVipActive(uid)) { user.taskState.once[task.id] = 1; onceChanged = true; }
      else if (task.title.includes('绑定手机') && profile.mobile) { user.taskState.once[task.id] = 1; onceChanged = true; }
      else if (task.title.includes('充值') && Array.isArray(user.orders) && user.orders.some((o) => o && o.type === 'recharge' && Number(o.status) === 1)) { user.taskState.once[task.id] = 1; onceChanged = true; }
    }
  }
  if (onceChanged) saveAppState();
  const onceTask = LOCAL_ONCE_TASKS.map((task) => buildGrowthTaskView(uid, task, 'once', user.taskState.once[task.id] || 0));
  return { dailyTask, onceTask, growthTasks: [] };
}

function getCheckinPayload(uid, checked, streak, total, prizes) {
  return {
    message: checked ? '今日已经签到，请勿重复签到' : '签到成功',
    checkin: { todayChecked: true, continuouslyDays: Number(streak || 0), cumulativeDays: Number(total || 0), doubleReward: false },
    prizes: prizes || null,
    prizeVideo: '',
  };
}

function applyCheckinReward(uid, streak) {
  const reward = LOCAL_CHECKIN_REWARDS[(Math.max(1, streak) - 1) % LOCAL_CHECKIN_REWARDS.length];
  const user = ensureGrowthState(uid);
  if (Number(reward.prizeType) === 1) grantIntegral(uid, reward.prizeCount, `签到奖励（第${streak}天）`);
  else grantCoinsLocal(uid, reward.prizeCount, `签到奖励（第${streak}天）`);
  const prize = {
    prizeImage: 'cf230705/image/1lh/28m/ph/2s4/32854ab4cdde119d50dfdaeb68c89aa4.png',
    prizeType: Number(reward.prizeType),
    prizeCount: Number(reward.prizeCount),
    prizeTitle: reward.prizeTitle,
  };
  user.transactions.unshift({ type: 'checkin', streak, coins: reward.prizeType === 2 ? reward.prizeCount : 0, integral: reward.prizeType === 1 ? reward.prizeCount : 0, at: new Date().toISOString() });
  saveAppState();
  return prize;
}

function growthError(code, msg, tip = '') {
  return {
    code,
    data: encryptHashData(JSON.stringify('nil')),
    hash: true,
    msg,
    time: new Date().toISOString(),
    tip: tip || msg,
  };
}

function getUserProfile(uid) {
  const user = getUser(uid);
  if (!user.profile || typeof user.profile !== 'object') user.profile = {};
  const profile = user.profile;
  if (typeof profile.name !== 'string' || !profile.name) profile.name = '测试';
  if (typeof profile.portrait !== 'string') profile.portrait = '';
  if (typeof profile.summary !== 'string') profile.summary = '';
  if (typeof profile.gender !== 'string') profile.gender = '';
  if (typeof profile.region !== 'string') profile.region = '';
  if (typeof profile.city !== 'string') profile.city = '';
  if (typeof profile.birthday !== 'string') profile.birthday = '';
  if (typeof profile.mobile !== 'string') profile.mobile = '';
  if (typeof profile.email !== 'string') profile.email = '';
  return profile;
}

function applyUserProfile(uid, rawBody) {
  let body = rawBody && typeof rawBody === 'object' ? { ...rawBody } : {};
  if (body.params && typeof body.params === 'object') body = { ...body.params, ...body };
  const alias = { name: 'name', nickname: 'name', nickName: 'name', portrait: 'portrait', avatar: 'portrait', avatarUrl: 'portrait', summary: 'summary', slogan: 'summary', sign: 'summary', signature: 'summary', intro: 'summary', gender: 'gender', sex: 'gender', region: 'region', city: 'city', birthday: 'birthday', mobile: 'mobile', phone: 'mobile', email: 'email' };
  if (body.key && body.value !== undefined && alias[body.key]) body[alias[body.key]] = body.value;
  const profile = getUserProfile(uid);
  const pick = (...keys) => {
    for (const key of keys) if (body[key] !== undefined && body[key] !== null) return body[key];
    return undefined;
  };
  const nameVal = pick('name');
  if (nameVal !== undefined) {
    const name = String(nameVal).trim();
    if (!name) return { ok: false, msg: '昵称不能为空' };
    profile.name = name.slice(0, 40);
  }
  for (const [key, keys, max] of [
    ['portrait', ['portrait'], 500],
    ['summary', ['summary'], 150],
    ['gender', ['gender'], 20],
    ['region', ['region'], 80],
    ['city', ['city'], 80],
    ['birthday', ['birthday'], 40],
    ['mobile', ['mobile'], 30],
    ['email', ['email'], 120],
  ]) {
    const value = pick(...keys);
    if (value !== undefined) profile[key] = String(value).trim().slice(0, max);
  }
  saveAppState();
  return { ok: true, profile };
}

function loginDeviceKey(body, request) {
  const headers = request.headers || {};
  let devId = '';
  for (const k of ['devID', 'devId', 'deviceID', 'deviceId', 'uuid', 'did']) {
    if (body && body[k]) { devId = String(body[k]).trim(); if (devId) break; }
  }
  if (!devId) {
    const candidates = [headers['x-user-agent'], headers['user-agent'], headers['x-device-id'], headers['deviceid'], headers['devid'], headers['x-devid']];
    for (const raw of candidates) {
      if (!raw) continue;
      let text = String(raw);
      for (let i = 0; i < 2; i++) {
        try { const decoded = decodeURIComponent(text); if (decoded === text) break; text = decoded; } catch { break; }
      }
      const m = text.match(/DevID\s*=\s*([^;,\s|]+)/i);
      if (m && m[1]) { devId = m[1]; break; }
    }
  }
  return devId ? `devid:${devId}` : '';
}

function resolveDeviceLoginUid(body, request) {
  const key = loginDeviceKey(body, request);
  if (!appState.deviceAccounts || typeof appState.deviceAccounts !== 'object') appState.deviceAccounts = {};
  if (key) {
    const existing = Number(appState.deviceAccounts[key] || 0);
    if (existing && appState.users && appState.users[String(existing)]) return existing;
  }
  const clientIp = adminClientIp(request);
  if (!checkDeviceRegisterRate(clientIp)) {
    const error = new Error('device register rate limited');
    error.code = 'REGISTER_RATE_LIMITED';
    throw error;
  }
  let uid = Math.max(2000001, Number(appState.nextLocalUid || 0));
  while (appState.users && appState.users[String(uid)]) uid += 1;
  appState.nextLocalUid = uid + 1;
  if (key) appState.deviceAccounts[key] = uid;
  getUser(uid);
  saveAppState();
  console.log('[login-account]', uid, key ? key.slice(0, 40) : 'no-device-key');
  return uid;
}

function buildLoginProfile(body, request) {
  const uid = Number((body && body.uid) || DEFAULT_UID);
  const now = new Date();
  const nowIso = now.toISOString();
  const devID = typeof body.devID === 'string' ? body.devID : '';
  const devType = typeof body.devType === 'string' ? body.devType : '';
  const devToken = typeof body.devToken === 'string' ? body.devToken : '';
  const sysType = typeof body.sysType === 'string' ? body.sysType : 'android';
  const ver = typeof body.ver === 'string' ? body.ver : '2.0.2';
  const registerIP = String(request.headers['x-forwarded-for'] || request.socket.remoteAddress || '').split(',')[0].trim();
  const puc = Buffer.from(JSON.stringify({ appID: 1, uid })).toString('base64');
  const localProfile = getUserProfile(uid);
  const social = getUser(uid);
  const fansCount = Object.values(appState.users || {}).reduce((n, u) => n + (u && u.follows && u.follows[String(uid)] ? 1 : 0), 0);
  const worksCount = (appState.socialPosts || []).filter((p) => p && String(p.uid) === String(uid)).length;
  const profile = {
    ...LOGIN_PROFILE_BASE,
    webToken: makeLocalToken({ exp: Math.floor(now.getTime() / 1000) + 7 * 86400, iat: Math.floor(now.getTime() / 1000), uid }, APP_TOKEN_SECRET),
    appStoreCode: JSON.stringify({ puc }),
    token: makeLocalToken({ timestamp: now.getTime() * 1000000, type: 0, uid, iat: Math.floor(now.getTime() / 1000), exp: Math.floor(now.getTime() / 1000) + 30 * 86400 }, APP_TOKEN_SECRET),
    imToken: Buffer.from(`local:${uid}`).toString('base64'),
    imUserId: uid,
    id: '6c0000000000000000000001',
    uid,
    devID,
    devType,
    devToken,
    registerIP,
    name: localProfile.name,
    portrait: localProfile.portrait,
    summary: localProfile.summary,
    gender: localProfile.gender,
    region: localProfile.region,
    city: localProfile.city,
    birthday: localProfile.birthday,
    mobile: localProfile.mobile,
    email: localProfile.email,
    follows: Object.keys(social.follows || {}).length,
    fans: fansCount,
    totalWorks: worksCount,
    collectionCount: Object.keys(social.collects || {}).length,
    buyVidCount: Object.keys(social.unlocks || {}).length,
    likeCount: Object.keys(social.likes || {}).length,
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
  const vip = getVipState(uid);
  if (isVipActive(uid)) {
    const expireIso = new Date(vip.expireAt).toISOString();
    profile.isVip = true;
    profile.vipLevel = Number(vip.level || 1);
    profile.vipName = vip.name || 'VIP会员';
    profile.vipExpireDate = expireIso;
    profile.goldVideoFreeExpire = expireIso;
    profile.goldVideoFreeLimit = Number(vip.goldVideoFreeLimit || 0);
    profile.allGoldVideoFree = Boolean(vip.allGoldVideoFree);
    profile.broadcastExpire = expireIso;
    profile.hasWhoringCard = true;
    profile.whoringCard = { hasWhoringCard: true, detailInfo: [] };
  }
  return profile;
}

function buildPublicProfile(targetUid, viewerUid) {
  const uid = Number(targetUid || DEFAULT_UID);
  const localProfile = getUserProfile(uid);
  const social = getUser(uid);
  const viewer = socialUser(Number(viewerUid || 0));
  const fansCount = Object.values(appState.users || {}).reduce((n, u) => n + (u && u.follows && u.follows[String(uid)] ? 1 : 0), 0);
  const worksCount = (appState.socialPosts || []).filter((p) => p && String(p.uid) === String(uid)).length;
  const isFollow = Boolean(viewer.follows && viewer.follows[String(uid)]);
  const vip = getVipState(uid);
  const activeVip = isVipActive(uid);
  const profile = {
    uid,
    id: String(uid),
    name: localProfile.name,
    nickname: localProfile.name,
    portrait: localProfile.portrait,
    avatar: localProfile.portrait,
    summary: localProfile.summary,
    gender: localProfile.gender,
    region: localProfile.region,
    city: localProfile.city,
    birthday: localProfile.birthday,
    follows: Object.keys(social.follows || {}).length,
    fans: fansCount,
    totalWorks: worksCount,
    collectionCount: Object.keys(social.collects || {}).length,
    buyVidCount: Object.keys(social.unlocks || {}).length,
    likeCount: Object.keys(social.likes || {}).length,
    isFollow,
    hasFollowed: isFollow,
    isVip: activeVip,
    vipLevel: activeVip ? Number(vip.level || 1) : 0,
    vipName: activeVip ? (vip.name || 'VIP会员') : '',
    vipExpireDate: activeVip ? new Date(vip.expireAt).toISOString() : '1970-01-01T08:00:00+08:00',
    hasWhoringCard: activeVip ? Boolean(vip.hasWhoringCard ?? true) : false,
    dramaExpire: activeVip ? new Date(vip.expireAt).toISOString() : '0001-01-01T00:00:00Z',
  };
  return profile;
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
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        if (request && request._authUid && parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          parsed.uid = request._authUid;
          if (parsed.params && typeof parsed.params === 'object' && !Array.isArray(parsed.params)) parsed.params.uid = request._authUid;
        }
        resolve(parsed);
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

// /video/play 的官方响应无论短剧还是普通视频都会返回相对 m3u8 路径（如 JHA-...），客户端会直接拼到
// /api/app/vid/m3u8/ 下并请求无票据的密钥接口，导致 /api/app/vid/sec 403。统一改写为本地 playback 路径。
function rewriteDramaVideoPlayWrapper(wrapper, body) {
  if (!wrapper || wrapper.code !== 200 || !wrapper.hash || typeof wrapper.data !== 'string') return wrapper;
  let payload;
  try {
    payload = JSON.parse(decryptHashData(wrapper.data));
  } catch {
    return wrapper;
  }
  if (!payload || typeof payload !== 'object' || !payload.policy || typeof payload.policy !== 'object') return wrapper;
  const source = typeof payload.policy.source === 'string' ? payload.policy.source.trim() : '';
  if (!source || /^(?:https?:)?\/\//i.test(source) || !/\.m3u8(?:$|\?)/i.test(source)) return wrapper;
  const input = body && typeof body === 'object' ? body : {};
  const videoType = String(input.videoType || payload.videoType || '').trim().toLowerCase();
  const candidates = videoType === 'drama'
    ? [input.subId, input.contentId, payload.subId, payload.videoId]
    : [payload.videoId, input.videoId, input.vid, input.contentId, input.subId, payload.subId];
  const videoId = candidates.map((v) => String(v || '').trim()).find((v) => /^[A-Za-z0-9_-]{1,64}$/.test(v)) || '';
  if (!videoId || source === `v/${videoId}.m3u8`) return wrapper;
  payload.policy = { ...payload.policy, source: `v/${videoId}.m3u8` };
  return encryptedResponse(payload);
}

function sendJson(request, response, status, value) {
  const logPath = String(request.url || '').split('?')[0];
  if (logPath.startsWith('/api/app/')) console.log('[appres]', status, value && value.code, logPath);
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
const LOCAL_VIP_PRODUCT = {"experimentId":"vip-card-2026_v50","experimentStatus":"ACTIVE","variant":"B","skinKey":"vip-card-skin-b","uiConfig":{"backgroundImage":"","badgeStyles":[{"badgeType":"NEW_USER_OFFER","backgroundColor":"#FFAE00","textColor":"#FFFFFF"},{"badgeType":"MOST_POPULAR","backgroundColor":"#FF0000","textColor":"#FFFFFF"}]},"list":[{"showType":1,"position":"会员卡","list":[{"productID":"6adbea03335bba5555380919","vipLevel":4,"productName":"至尊永久卡","alias":"","desc":"一天不到1毛钱","duration":99999,"type":0,"sendGame":false,"bgImg":"cf230705/image/33x/2u7/1es/1vt/144bbffc979d0ef775db7437a4335468.gif","endBgImg":"cf230705/image/33x/2u7/1es/1vt/144bbffc979d0ef775db7437a4335468.gif","originalPrice":6000,"discountedPrice":3000,"discountedPriceIos":3000,"discountedPriceAnd":3000,"productType":0,"sort":1,"status":true,"position":"680b57ee61ffc2e4224f7ad2","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":false,"timesAWeek":0,"videoDiscount":0,"privilege":[700,690,680,670,660,650,640,630,620,610,600,590,580,570,560,550,540,150,100,50,40,300],"giveCoin":0,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":99999,"goldVideoFreeLimit":999999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"至尊永久卡","newBgImg":"cf230705/image/33x/2u7/1es/1vt/144bbffc979d0ef775db7437a4335468.gif","endBgSelectImg":"cf230705/image/33x/2u7/1es/1vt/144bbffc979d0ef775db7437a4335468.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/sb/2kp/nw/1qh/1469a805c94df7d483aff19d08530935.webp","privilegeName":"黄果原创短剧","privilegeDesc":"永久免费观看","isCore":true},{"img":"cf230705/image/2e8/1fn/22f/1mq/4ed7748537ca56adae1b413249650467.webp","privilegeName":"优质情色短剧","privilegeDesc":"永久免费观看","isCore":true},{"img":"cf230705/image/1bg/ic/2br/a6/1fe41b8a56ef8b002fdb5dac66becbb4.png","privilegeName":"成人AI短剧","privilegeDesc":"永久免费观看","isCore":false},{"img":"cf230705/image/2sb/rk/16f/mp/5e5401c260e0d5f36b62254557355740.png","privilegeName":"二次元漫剧","privilegeDesc":"永久免费观看","isCore":false},{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信免费","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":5,"downloadCount":99999,"luckyDrawCount":0,"chatPrice":-1,"signDays":0,"advanceAmount":0,"balanceAmount":0,"allGoldVideoFree":false,"startTime":"0001-01-01T08:36:32+08:05","endTime":"0001-01-01T08:36:32+08:05","activityTime":"0001-01-01T00:00:00Z","broadcastDays":99999,"dramaDays":99999,"prepaidPrivilege":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":0,"advanceDuration":0,"advanceExpires":"0001-01-01T08:36:32+08:05","allowedUpgradeCards":[{"productID":"6adbeb3c335bba5555380925","productName":"果粉永久卡"},{"productID":"6adbec43335bba555538092a","productName":"果粉季卡"},{"productID":"6ad58d111dbcafb56f50c476","productName":"新人永久卡"},{"productID":"6ad59d961dbcafb56f50c512","productName":"短剧日卡"},{"productID":"6ad5957f1dbcafb56f50c4ab","productName":"短剧周卡"},{"productID":"6ad59e4b1dbcafb56f50c516","productName":"短剧月卡"},{"productID":"6ad5945b1dbcafb56f50c4a7","productName":"预售永久卡"},{"productID":"6adbed11335bba5555380930","productName":"果粉月卡"},{"productID":"6ad58dfb1dbcafb56f50c478","productName":"永久短剧卡"},{"productID":"6af7a0efaa0f2eb397389feb","productName":"体验周卡"},{"productID":"6af7f07caa0f2eb39738a117","productName":"New！体验周卡"}],"updatedAt":"2026-12-23T14:15:20.435+08:00","createdAt":"2026-10-24T07:13:07.179+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 45.25 USDT","recommend":false,"channel":"usdt"}],"badgeType":"MOST_POPULAR","badgeText":"全站永久免费"},{"productID":"6adbeb3c335bba5555380925","vipLevel":3,"productName":"果粉永久卡","alias":"","desc":"VIP+AV永久免费","duration":99999,"type":0,"sendGame":false,"bgImg":"cf230705/image/2ah/pc/1xi/2ce/3bd21c527865607aee7a4283bb3382c3.gif","endBgImg":"cf230705/image/2ah/pc/1xi/2ce/3bd21c527865607aee7a4283bb3382c3.gif","originalPrice":4000,"discountedPrice":2000,"discountedPriceIos":2000,"discountedPriceAnd":2000,"productType":0,"sort":3,"status":true,"position":"680b57ee61ffc2e4224f7ad2","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":false,"timesAWeek":0,"videoDiscount":0,"privilege":[650,640,630,620,610,600,590,580,570,560,550,540,300,150,50,40,90,660,280],"giveCoin":688,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":99999,"goldVideoFreeLimit":9999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"果粉永久卡","newBgImg":"cf230705/image/2ah/pc/1xi/2ce/3bd21c527865607aee7a4283bb3382c3.gif","endBgSelectImg":"cf230705/image/2ah/pc/1xi/2ce/3bd21c527865607aee7a4283bb3382c3.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":true},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/kj/en/i4/d0/4c2456128fb9a762b8ef0f81c4b2a583.webp","privilegeName":"赠688金币","privilegeDesc":"可解锁短剧视频","isCore":true},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信1金币","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":1,"downloadCount":0,"luckyDrawCount":0,"chatPrice":1,"signDays":0,"advanceAmount":0,"balanceAmount":0,"allGoldVideoFree":false,"startTime":"0001-01-01T08:24:21+08:05","endTime":"0001-01-01T08:24:21+08:05","activityTime":"0001-01-01T00:00:00Z","broadcastDays":99999,"dramaDays":0,"prepaidPrivilege":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":0,"advanceDuration":0,"advanceExpires":"0001-01-01T08:24:21+08:05","allowedUpgradeCards":[{"productID":"6adbed11335bba5555380930","productName":"果粉月卡"},{"productID":"6adbec43335bba555538092a","productName":"果粉季卡"},{"productID":"6ad59d961dbcafb56f50c512","productName":"短剧日卡"},{"productID":"6af7a0efaa0f2eb397389feb","productName":"体验周卡"},{"productID":"6af7f07caa0f2eb39738a117","productName":"New！体验周卡"}],"updatedAt":"2026-12-29T09:43:19.747+08:00","createdAt":"2026-10-24T07:18:20.422+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 30.17 USDT","recommend":false,"channel":"usdt"}],"badgeType":"NEW_USER_OFFER","badgeText":"赠688金币"},{"productID":"6adbec43335bba555538092a","vipLevel":2,"productName":"果粉季卡","alias":"","desc":"VIP+AV 90日免费","duration":90,"type":0,"sendGame":false,"bgImg":"cf230705/image/2ao/89/277/2lz/dc8700b4280dc61848d16265f1603b02.gif","endBgImg":"cf230705/image/2ao/89/277/2lz/dc8700b4280dc61848d16265f1603b02.gif","originalPrice":2000,"discountedPrice":1000,"discountedPriceIos":1000,"discountedPriceAnd":1000,"productType":0,"sort":4,"status":true,"position":"680b57ee61ffc2e4224f7ad2","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":false,"timesAWeek":0,"videoDiscount":0,"privilege":[650,640,630,620,610,600,590,580,570,560,550,540,150,50,40,660,300,90,260],"giveCoin":588,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":90,"goldVideoFreeLimit":999999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"果粉季卡","newBgImg":"cf230705/image/2ao/89/277/2lz/dc8700b4280dc61848d16265f1603b02.gif","endBgSelectImg":"cf230705/image/2ao/89/277/2lz/dc8700b4280dc61848d16265f1603b02.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":true},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/kj/en/i4/d0/4c2456128fb9a762b8ef0f81c4b2a583.webp","privilegeName":"赠588金币","privilegeDesc":"可解锁短剧视频","isCore":true},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信1金币","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":1,"downloadCount":0,"luckyDrawCount":0,"chatPrice":0,"signDays":0,"advanceAmount":0,"balanceAmount":0,"allGoldVideoFree":false,"startTime":"0001-01-01T08:27:56+08:05","endTime":"0001-01-01T08:27:56+08:05","activityTime":"0001-01-01T00:00:00Z","broadcastDays":90,"dramaDays":0,"prepaidPrivilege":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":0,"advanceDuration":0,"advanceExpires":"0001-01-01T08:27:56+08:05","allowedUpgradeCards":[{"productID":"6adbed11335bba5555380930","productName":"果粉月卡"},{"productID":"6af7a0efaa0f2eb397389feb","productName":"体验周卡"},{"productID":"6af7f07caa0f2eb39738a117","productName":"New！体验周卡"}],"updatedAt":"2026-12-29T09:43:30.112+08:00","createdAt":"2026-10-24T07:22:43.133+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 15.08 USDT","recommend":false,"channel":"usdt"}],"badgeType":"NEW_USER_OFFER","badgeText":"赠588金币"},{"productID":"6adbed11335bba5555380930","vipLevel":1,"productName":"果粉月卡","alias":"","desc":"VIP+AV 30日免费","duration":30,"type":0,"sendGame":false,"bgImg":"cf230705/image/1ok/2o6/2da/mo/400261f6669e48c30de08244a15a31ca.gif","endBgImg":"cf230705/image/1ok/2o6/2da/mo/400261f6669e48c30de08244a15a31ca.gif","originalPrice":1000,"discountedPrice":500,"discountedPriceIos":500,"discountedPriceAnd":500,"productType":0,"sort":5,"status":true,"position":"680b57ee61ffc2e4224f7ad2","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":false,"timesAWeek":0,"videoDiscount":0,"privilege":[660,650,640,630,620,610,600,590,580,570,560,550,540,300,150,50,40,90,290],"giveCoin":288,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":30,"goldVideoFreeLimit":9999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"果粉月卡","newBgImg":"cf230705/image/1ok/2o6/2da/mo/400261f6669e48c30de08244a15a31ca.gif","endBgSelectImg":"cf230705/image/1ok/2o6/2da/mo/400261f6669e48c30de08244a15a31ca.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":true},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/kj/en/i4/d0/4c2456128fb9a762b8ef0f81c4b2a583.webp","privilegeName":"赠288金币","privilegeDesc":"可解锁短剧视频","isCore":true},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信1金币","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":1,"downloadCount":0,"luckyDrawCount":0,"chatPrice":0,"signDays":0,"advanceAmount":0,"balanceAmount":0,"allGoldVideoFree":false,"startTime":"0001-01-01T08:26:30+08:05","endTime":"0001-01-01T08:26:30+08:05","activityTime":"0001-01-01T00:00:00Z","broadcastDays":30,"dramaDays":0,"prepaidPrivilege":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":0,"advanceDuration":0,"advanceExpires":"0001-01-01T08:26:30+08:05","allowedUpgradeCards":[{"productID":"6af7f07caa0f2eb39738a117","productName":"New！体验周卡"},{"productID":"6af7a0efaa0f2eb397389feb","productName":"体验周卡"}],"updatedAt":"2026-12-29T09:43:38.711+08:00","createdAt":"2026-10-24T07:26:09.456+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 7.54 USDT","recommend":false,"channel":"usdt"}],"badgeType":"MOST_POPULAR","badgeText":"赠288金币"},{"productID":"6af7a0efaa0f2eb397389feb","vipLevel":1,"productName":"体验周卡","alias":"","desc":"新手推荐！AV7日免费","duration":7,"type":0,"sendGame":false,"bgImg":"cf230705/image/eo/kl/1ay/8z/d620217aba22ff95f3b540b6324d4602.gif","endBgImg":"cf230705/image/eo/kl/1ay/8z/d620217aba22ff95f3b540b6324d4602.gif","originalPrice":1000,"discountedPrice":300,"discountedPriceIos":300,"discountedPriceAnd":300,"productType":0,"sort":6,"status":true,"position":"680b57ee61ffc2e4224f7ad2","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":false,"timesAWeek":0,"videoDiscount":0,"privilege":[660,650,640,630,620,610,600,590,580,570,560,550,540,300,150,90,50,40,259],"giveCoin":88,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":7,"goldVideoFreeLimit":9999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"体验周卡","newBgImg":"cf230705/image/eo/kl/1ay/8z/d620217aba22ff95f3b540b6324d4602.gif","endBgSelectImg":"cf230705/image/eo/kl/1ay/8z/d620217aba22ff95f3b540b6324d4602.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":true},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/kj/en/i4/d0/4c2456128fb9a762b8ef0f81c4b2a583.webp","privilegeName":"赠88金币","privilegeDesc":"可解锁短剧视频","isCore":true},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信1金币","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":1,"downloadCount":3,"luckyDrawCount":0,"chatPrice":0,"signDays":0,"advanceAmount":0,"balanceAmount":0,"allGoldVideoFree":false,"startTime":"0001-01-01T08:15:02+08:05","endTime":"0001-01-01T08:15:02+08:05","activityTime":"0001-01-01T00:00:00Z","broadcastDays":7,"dramaDays":0,"prepaidPrivilege":{"coinVideoLimitPerDay":0,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":0,"advanceDuration":0,"advanceExpires":"0001-01-01T08:15:02+08:05","allowedUpgradeCards":[],"updatedAt":"2026-12-23T14:46:33.966+08:00","createdAt":"2026-11-14T07:44:47.546+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 4.52 USDT","recommend":false,"channel":"usdt"}],"badgeType":"NEW_USER_OFFER","badgeText":"赠88金币"}],"positionID":"680b57ee61ffc2e4224f7ad2"},{"showType":1,"position":"预售卡","list":[{"productID":"6af01ccac18fdc839f862cc6","vipLevel":4,"productName":"黄果畅游卡 2.0","alias":"","desc":"尾款结清短剧无限看","duration":99999,"type":0,"sendGame":false,"bgImg":"cf230705/image/h6/9w/6a/36/624a8c2c22c5878238e9787141ad492e.gif","endBgImg":"cf230705/image/h6/9w/6a/36/624a8c2c22c5878238e9787141ad492e.gif","originalPrice":10000,"discountedPrice":2500,"discountedPriceIos":2500,"discountedPriceAnd":2500,"productType":21,"sort":2,"status":true,"position":"680b589d61ffc2e4224f7ad4","unitPriceDisplay":true,"actionDesc":"","privilegeDesc":"","showCountdownTime":0,"isAmountPay":false,"isHomePopUp":true,"timesAWeek":0,"videoDiscount":0,"privilege":[150,100,50,40,640,630,620,610,600,590,580,570,560,550,540,300,650,680,670,660],"giveCoin":0,"everyDayGiveCoin":0,"giveFruitCoin":0,"goldVideoFreeDay":99999,"goldVideoFreeLimit":999999999,"chanSplitMod":0,"serviceTime":0,"payVidDiscount":0,"goldVideoCouponNum":0,"goldVideoCouponCount":0,"newName":"黄果畅游卡 2.0","newBgImg":"cf230705/image/h6/9w/6a/36/624a8c2c22c5878238e9787141ad492e.gif","endBgSelectImg":"cf230705/image/h6/9w/6a/36/624a8c2c22c5878238e9787141ad492e.gif","exclusiveOffer":"","vipCardDesc":"","newPrivilege":[{"img":"cf230705/image/1bg/ic/2br/a6/1fe41b8a56ef8b002fdb5dac66becbb4.png","privilegeName":"成人AI短剧","privilegeDesc":"永久免费观看","isCore":true},{"img":"cf230705/image/2sb/rk/16f/mp/5e5401c260e0d5f36b62254557355740.png","privilegeName":"二次元漫剧","privilegeDesc":"永久免费观看","isCore":true},{"img":"cf230705/image/o2/2pr/2e4/we/dd8c13e32312025f1c967527d83a9be6.png","privilegeName":"VIP视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/274/aq/1yx/6b/03295040a10575c0c6921bf0a80a3222.png","privilegeName":"AV視頻","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/x2/cu/278/16h/9d77b20653c2325ee25921b813238eb9.png","privilegeName":"3D精选动画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/19/2pc/2jz/o4/903ca89b89c6ce4273b38f540d3538ee.png","privilegeName":"唯美漫画","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/324/2d7/3a/1q/95ed7f5e1747b17348d7f4661f14ee06.png","privilegeName":"有声小说","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1i4/9v/5a/22h/13fd05eb31ca9f4fd1f8ad9de8b1008f.png","privilegeName":"酪梨视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/18z/1wa/eg/cr/c0cf40238d70df4a0443c36b497ec6da.png","privilegeName":"乱伦视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1tk/sa/s3/2ng/dd6d380a7606ee9ab7740fcc6084177c.png","privilegeName":"国产AV视频","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1cg/2mt/vw/hp/96e2a36097426af0be9cc0bf8c3c94b7.png","privilegeName":"素人探花","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1z1/1iz/un/163/2de5dd31a56fb12c74978e0523f1805d.png","privilegeName":"欧美蜜桃臀","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/3y/14q/2xy/30/baf93eea7c84c0c2d1807410b70c4e45.png","privilegeName":"韩国三级片","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/fc/71/1pn/15a/3c0186f8c68455a3e90fd8fa35fa313c.png","privilegeName":"动漫合辑","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/309/3a/322/j0/7eb974ad846079c5e8d9f307f13bc63b.png","privilegeName":"外网综艺","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/344/1g/2k5/1gn/3fe6d31999e84c1a334b74dd74af3e22.png","privilegeName":"解锁直播","privilegeDesc":"免费观看","isCore":false},{"img":"cf230705/image/1r8/2k1/2mf/26r/f48f56aece5ab795ba158a9abd4eba2c.png","privilegeName":"帖子发布","privilegeDesc":"社区发布帖子","isCore":false},{"img":"cf230705/image/hh/2og/25v/c8/b991ec184204f4d61002aab45dc53965.png","privilegeName":"私信免费","privilegeDesc":"聊骚文爱约炮","isCore":false},{"img":"cf230705/image/28b/1xe/1q/1fv/bd0feac3ffdcd7eb8c50b33dd7782e1e.png","privilegeName":"会员免广告","privilegeDesc":"丝滑看片","isCore":false},{"img":"cf230705/image/12a/1bg/1rh/144/5f73a3cc6c9c1eb1b513f8aa0c8fbce8.png","privilegeName":"专属客服","privilegeDesc":"24小时待命","isCore":false}],"aiUndressCount":5,"downloadCount":99999,"luckyDrawCount":0,"chatPrice":-1,"signDays":0,"advanceAmount":2500,"balanceAmount":1000,"allGoldVideoFree":true,"startTime":"2026-11-06T00:00:00+08:00","endTime":"2027-03-31T00:00:00+08:00","activityTime":"2026-11-06T00:00:00+08:00","broadcastDays":99999,"dramaDays":99999,"prepaidPrivilege":{"coinVideoLimitPerDay":99999,"luckyDrawLimitPerDay":0,"aiUndressLimitPerDay":0,"downloadLimitPerDay":0},"advanceVipLevel":1,"advanceDuration":30,"advanceExpires":"2027-03-31T00:00:00+08:00","allowedUpgradeCards":[{"productID":"6adbeb3c335bba5555380925","productName":"果粉永久卡"},{"productID":"6adbec43335bba555538092a","productName":"果粉季卡"},{"productID":"6adbed11335bba5555380930","productName":"果粉月卡"},{"productID":"6af7a0efaa0f2eb397389feb","productName":"体验周卡"},{"productID":"6af7f07caa0f2eb39738a117","productName":"New！体验周卡"}],"updatedAt":"2026-12-29T09:45:27.574+08:00","createdAt":"2026-11-08T14:55:06.5+08:00","isUpgrade":false,"currentVipName":"","currentVipPrice":0,"purchasePrice":0,"rchgType":[{"type":"alipay","typeName":"支付宝(官方强烈推荐)","typeDesc":"","recommend":false,"channel":"alipay"},{"type":"wechat","typeName":"微信(当前通道拥挤)","typeDesc":"","recommend":false,"channel":"wechat"},{"type":"usdt","typeName":"USDT(官方)","typeDesc":"预计 37.71 USDT","recommend":false,"channel":"usdt"}],"badgeType":"NEW_USER_OFFER","badgeText":"倒数1天！"}],"positionID":"680b589d61ffc2e4224f7ad4"},{"showType":1,"position":"特权卡","list":[],"positionID":"680b589361ffc2e4224f7ad3"}],"integralList":[{"id":"650d1cc714c8d6def93eca97","name":"1天VIP","duration":1,"type":1,"desc":"","img":"cf230705/image/qo/u3/2sj/2jq/7c6c97377dee927472d7be072e59f21c.png","price":400},{"id":"650d1c7514c8d6def93eca93","name":"7日VIP","duration":7,"type":1,"desc":"","img":"cf230705/image/1ru/sz/2mz/35/574f76ff948d1bd6ca0f54fd9fcaabca.png","price":3000},{"id":"6617af77a0a97ae2d34a70f8","name":"AI脱衣","duration":10,"type":2,"desc":"","img":"cf230705/image/el/93/318/2du/7416b7980e3e76f3183e7be5cc4191ed.png","price":1000},{"id":"6617afd6a0a97ae2d34a70fd","name":"AI科技（5次）","duration":10,"type":2,"desc":"","img":"cf230705/image/2rv/ju/18n/19k/bf4517d895b9df476c31ec67a34046d2.png","price":500},{"id":"69845a402e61dcd013e8e253","name":"AI体验卡1次","duration":10,"type":2,"desc":"","img":"cf230705/image/2cb/2vs/a0/gv/575db6e40ffffb717d284f60798608f7.png","price":100},{"id":"69845a7d2e61dcd013e8e255","name":"观影券一张","duration":10,"type":4,"desc":"","img":"cf230705/image/33w/2ih/3d/2pc/5cf687922f4f9c5ac218e7dfc6333d02.png","price":200},{"id":"650d1ca514c8d6def93eca95","name":"30天VIP","duration":30,"type":1,"desc":"","img":"cf230705/image/2ys/jo/277/qu/8f8bb3f6073a3d790f5e4c892c72570e.png","price":4000}],"daichong":{"isReconnect":false,"traders":null,"url":"","wsUrl":"","picUrl":"","userInfo":{},"chargeMoney":0,"limit":0},"isNewUser":true};
const PRESALE_PRODUCT_ID = '6af01ccac18fdc839f862cc6';
const PRESALE_START = '2026-11-06T00:00:00+08:00';
const PRESALE_END = '2027-03-31T00:00:00+08:00';
function getPresaleState(uid = DEFAULT_UID) {
  const user = getUser(uid);
  if (!user.presale || typeof user.presale !== 'object') {
    user.presale = { status: 0, balancePayment: false, oid: '', updatedAt: null };
  }
  return user.presale;
}
function isPresaleOpened(uid = DEFAULT_UID) {
  return Number(getPresaleState(uid).status || 0) >= 2;
}
function getVipState(uid = DEFAULT_UID) {
  const user = getUser(uid);
  if (!user.vip || typeof user.vip !== 'object') {
    user.vip = { level: 0, name: '', expireAt: 0, productID: '', allGoldVideoFree: false, goldVideoFreeLimit: 0, updatedAt: null };
  }
  return user.vip;
}
function isVipActive(uid = DEFAULT_UID) {
  const vip = getVipState(uid);
  return Number(vip.level || 0) > 0 && Number(vip.expireAt || 0) > Date.now();
}
function findVipProduct(productID) {
  for (const group of (LOCAL_VIP_PRODUCT.list || [])) {
    for (const item of (group.list || [])) {
      if (item && String(item.productID) === String(productID)) return item;
    }
  }
  return null;
}
function findProductIdInBody(value, depth = 0) {
  if (depth > 4 || value == null) return '';
  if (typeof value === 'string') return findVipProduct(value) ? value : '';
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findProductIdInBody(item, depth + 1);
      if (found) return found;
    }
    return '';
  }
  if (typeof value !== 'object') return '';
  for (const key of ['productID', 'productId', 'cId', 'goodsId', 'id']) {
    const v = value[key];
    if (typeof v === 'string' && findVipProduct(v)) return v;
  }
  for (const v of Object.values(value)) {
    const found = findProductIdInBody(v, depth + 1);
    if (found) return found;
  }
  return '';
}

function activateVip(uid, product) {
  const vip = getVipState(uid);
  const now = Date.now();
  const days = Math.max(1, Number(product.duration || 1));
  const base = Number(vip.expireAt || 0) > now ? Number(vip.expireAt) : now;
  vip.level = Number(product.vipLevel || 1);
  vip.name = String(product.productName || product.newName || 'VIP会员');
  vip.expireAt = base + days * 86400000;
  vip.productID = String(product.productID || '');
  vip.allGoldVideoFree = Boolean(product.allGoldVideoFree);
  vip.goldVideoFreeLimit = Number(product.goldVideoFreeLimit || 9999999);
  vip.updatedAt = new Date(now).toISOString();
  saveAppState();
  completeGrowthTask(uid, (task) => task.title.includes('VIP'));
  return vip;
}


const PAY_CHANNEL_KEYS = ['alipay', 'wechat', 'usdt'];
const PAY_CHANNEL_DEFAULTS = {
  alipay: {
    key: 'alipay', name: '支付宝', enabled: true, mode: 'mock',
    appId: '', merchantId: '', gateway: 'https://openapi.alipay.com/gateway.do',
    privateKey: '', publicKey: '', checkoutUrl: '', notifyUrl: '', returnUrl: '', callbackSecret: '', remark: '',
  },
  wechat: {
    key: 'wechat', name: '微信支付', enabled: true, mode: 'mock',
    appId: '', mchId: '', apiV3Key: '', certSerial: '', privateKey: '',
    checkoutUrl: '', notifyUrl: '', returnUrl: '', callbackSecret: '', remark: '',
  },
  usdt: {
    key: 'usdt', name: 'USDT', enabled: true, mode: 'mock',
    network: 'TRC20', address: '', apiKey: '', rate: '',
    checkoutUrl: '', notifyUrl: '', callbackSecret: '', remark: '',
  },
};
const ADMIN_MODULE_DEFAULTS = {
  video: { title: '短视频', enabled: true, desc: '普通视频浏览、播放、金币解锁与下载' },
  drama: { title: '短剧', enabled: true, desc: '短剧首页、剧集解锁与播放' },
  live: { title: '直播', enabled: true, desc: '官方直播模块代理' },
  ai: { title: 'AI 创作', enabled: true, desc: 'AI 模块与工具入口' },
  community: { title: '社区', enabled: true, desc: '帖子、评论、点赞与反馈' },
  im: { title: 'IM 消息', enabled: false, desc: '当前为本地占位，未接官方 IM' },
  download: { title: '下载', enabled: true, desc: '视频下载额度与授权' },
  ads: { title: '广告', enabled: false, desc: '已按要求关闭，后台保留开关' },
  withdraw: { title: '提现', enabled: true, desc: '提现申请与审核' },
  invite: { title: '邀请', enabled: true, desc: '邀请码、绑定与奖励' },
  checkin: { title: '签到与任务', enabled: true, desc: '签到、积分任务与兑换' },
  search: { title: '搜索', enabled: true, desc: '视频/短剧搜索' },
  novel: { title: '小说', enabled: true, desc: '小说入口与内容' },
  payment: { title: '支付', enabled: true, desc: '支付宝 / 微信 / USDT 三通道' },
};

function normalizePayChannelKey(value) {
  if (value === null || value === undefined) return '';
  const text = String(value).trim();
  if (!text) return '';
  const raw = text.toLowerCase().replace(/[\s_-]+/g, '');
  if (PAY_CHANNEL_KEYS.includes(raw)) return raw;
  if (/alipay|ali|zfb|zhifubao/.test(raw) || /支付宝/.test(text)) return 'alipay';
  if (/wechat|weixin|wxpay|wx/.test(raw) || /微信/.test(text)) return 'wechat';
  if (/usdt|tether|trc20|erc20|omni/.test(raw) || /泰达/.test(text)) return 'usdt';
  return '';
}

function adminEnsureSettings() {
  if (!appState.adminSettings || typeof appState.adminSettings !== 'object' || Array.isArray(appState.adminSettings)) appState.adminSettings = {};
  const s = appState.adminSettings;
  if (!s.paymentChannels || typeof s.paymentChannels !== 'object' || Array.isArray(s.paymentChannels)) s.paymentChannels = {};
  for (const key of PAY_CHANNEL_KEYS) {
    const def = PAY_CHANNEL_DEFAULTS[key];
    const cur = s.paymentChannels[key] && typeof s.paymentChannels[key] === 'object' && !Array.isArray(s.paymentChannels[key]) ? s.paymentChannels[key] : {};
    const merged = { ...def, ...cur, key };
    if (!['mock', 'external', 'disabled'].includes(merged.mode)) merged.mode = 'mock';
    merged.enabled = merged.enabled !== false;
    s.paymentChannels[key] = merged;
  }
  if (!s.modules || typeof s.modules !== 'object' || Array.isArray(s.modules)) s.modules = {};
  for (const [key, def] of Object.entries(ADMIN_MODULE_DEFAULTS)) {
    const cur = s.modules[key] && typeof s.modules[key] === 'object' && !Array.isArray(s.modules[key]) ? s.modules[key] : {};
    s.modules[key] = { ...def, ...cur };
  }
  return s;
}

function choosePayChannelKey(body) {
  const channels = adminEnsureSettings().paymentChannels;
  let requested = '';
  if (body && typeof body === 'object') {
    for (const field of ['payChannel', 'channel', 'payMethod', 'payWay', 'payment', 'payType']) {
      if (body[field] !== undefined && body[field] !== null && body[field] !== '') {
        requested = normalizePayChannelKey(body[field]);
        if (requested) break;
      }
    }
  }
  if (requested && channels[requested] && channels[requested].enabled !== false && channels[requested].mode !== 'disabled') return requested;
  const fallback = PAY_CHANNEL_KEYS.find((key) => channels[key] && channels[key].enabled !== false && channels[key].mode !== 'disabled');
  return fallback || 'alipay';
}

const PAY_MOCK_SECRET_ENV = String(process.env.HG_PAY_MOCK_SECRET || '').trim();
const PAY_MOCK_SECRET = PAY_MOCK_SECRET_ENV || crypto.randomBytes(32).toString('hex');
if (!PAY_MOCK_SECRET_ENV) console.warn('[security] HG_PAY_MOCK_SECRET not set; using ephemeral mock payment secret');
function payMockToken(orderId) {
  return crypto.createHmac('sha256', PAY_MOCK_SECRET).update(`mock:${orderId}`).digest('hex').slice(0, 32);
}

function orderPayUrl(order) {
  const channels = adminEnsureSettings().paymentChannels;
  const channelKey = normalizePayChannelKey(order && order.payChannel) || 'alipay';
  const channel = channels[channelKey] || channels.alipay || {};
  if (channel.mode === 'external' && channel.checkoutUrl) {
    return String(channel.checkoutUrl)
      .replace(/\{orderId\}/g, encodeURIComponent(order.orderId))
      .replace(/\{orderNo\}/g, encodeURIComponent(order.orderId))
      .replace(/\{money\}/g, encodeURIComponent(String(order.money || 0)))
      .replace(/\{amount\}/g, encodeURIComponent(String(order.money || 0)))
      .replace(/\{uid\}/g, encodeURIComponent(String(order.uid || 0)));
  }
  if (channel.mode === 'disabled') return '';
  const base = `${LOCAL_PUBLIC_BASE}/pay/mock/${encodeURIComponent(order.orderId)}?t=${encodeURIComponent(order.mockToken || payMockToken(order.orderId))}`;
  return `${base}&channel=${encodeURIComponent(channel.key || channelKey)}`;
}

function createPendingOrder(uid, options) {
  const user = getUser(uid);
  if (!Array.isArray(user.orders)) user.orders = [];
  const type = String(options.type || 'recharge');
  const prefix = type === 'vip' ? 'VIP' : (type === 'presale' ? 'PRESALE' : 'HG');
  const orderId = `${prefix}${Date.now()}${crypto.randomBytes(4).toString('hex')}`;
  const now = new Date().toISOString();
  const payChannel = normalizePayChannelKey(options.payChannel) || 'alipay';
  const channelCfg = adminEnsureSettings().paymentChannels[payChannel] || PAY_CHANNEL_DEFAULTS[payChannel] || PAY_CHANNEL_DEFAULTS.alipay;
  const order = {
    orderId,
    id: orderId,
    uid: Number(uid),
    type,
    title: options.title || '',
    packageId: options.packageId || '',
    packageName: options.packageName || options.productName || options.title || '',
    productId: options.productId || '',
    productName: options.productName || '',
    coins: Number(options.coins || 0),
    money: Number(options.money || 0),
    amount: Number(options.amount || options.coins || options.money || 0),
    payChannel,
    payChannelName: channelCfg.name || payChannel,
    payChannelMode: channelCfg.mode || 'mock',
    status: 0,
    payStatus: 0,
    paid: false,
    createdAt: now,
    updatedAt: now,
    paidAt: null,
    mockToken: payMockToken(orderId),
  };
  user.orders.unshift(order);
  if (user.orders.length > 200) user.orders.length = 200;
  saveAppState();
  return order;
}

function findOrderById(orderId) {
  const target = String(orderId || '');
  if (!target) return null;
  for (const user of Object.values(appState.users || {})) {
    if (!user || !Array.isArray(user.orders)) continue;
    const order = user.orders.find((item) => item && (String(item.orderId) === target || String(item.id) === target));
    if (order) return { user, order };
  }
  return null;
}

function applyPaidOrder(user, order) {
  const uid = Number(user.uid || order.uid || DEFAULT_UID);
  if (!user.wallet || typeof user.wallet !== 'object') user.wallet = { ...LOCAL_WALLET, uid };
  const now = new Date().toISOString();
  if (order.type === 'recharge') {
    const coins = Number(order.coins || 0);
    user.wallet.amount = Number(user.wallet.amount || 0) + coins;
    user.wallet.fruitCoin = Number(user.wallet.fruitCoin || 0) + coins;
    if (!Array.isArray(user.transactions)) user.transactions = [];
    user.transactions.unshift({ type: 'recharge', orderId: order.orderId, packageId: order.packageId, coins, money: Number(order.money || 0), at: now });
    if (user.transactions.length > 200) user.transactions.length = 200;
    completeGrowthTask(uid, (task) => task.title.includes('充值'));
  } else if (order.type === 'vip') {
    const product = findVipProduct(order.productId) || order.productSnapshot;
    if (product) activateVip(uid, product);
  } else if (order.type === 'presale') {
    const state = getPresaleState(uid);
    if (Number(state.status || 0) < 1) state.status = 1;
    else if (Number(state.status || 0) < 2) state.status = 2;
    state.balancePayment = true;
    state.oid = order.orderId;
    state.updatedAt = now;
  }
}

function settlePendingOrder(orderId, options = {}) {
  const found = findOrderById(orderId);
  if (!found) return { ok: false, code: 4040, msg: '订单不存在' };
  const { user, order } = found;
  // Idempotent: a paid order is never credited/activated/presale-advanced twice.
  if (Number(order.status) === 1 && Number(order.payStatus) === 1) {
    return { ok: true, alreadyPaid: true, order, user };
  }
  if (Number(order.status) !== 0 || Number(order.payStatus) !== 0) {
    return { ok: false, code: 4090, msg: '订单状态异常' };
  }
  if (options.paidAmount !== undefined && options.paidAmount !== null && Number(options.paidAmount) !== Number(order.money || 0)) {
    return { ok: false, code: 4001, msg: '支付金额与订单不一致' };
  }
  order.status = 1;
  order.payStatus = 1;
  order.paid = true;
  order.paidAt = new Date().toISOString();
  order.updatedAt = order.paidAt;
  order.channel = String(options.channel || 'mock');
  order.transactionId = String(options.transactionId || `${order.channel}_${crypto.randomBytes(8).toString('hex')}`);
  applyPaidOrder(user, order);
  saveAppState();
  return { ok: true, alreadyPaid: false, order, user };
}

function buildPresaleAdvanceStatus(uid = DEFAULT_UID) {
  const state = getPresaleState(uid);
  return {
    activityStatus: true,
    activityPopup: false,
    activityPopUp: false,
    gameActivityPopUp: false,
    gameActivityStatus: false,
    balancePayment: state.status >= 1,
    balanceAmount: 1000,
    status: Number(state.status || 0),
    startTime: PRESALE_START,
    endTime: PRESALE_END,
    oid: state.oid || '',
    privilegeLimit: {
      hasLimit: false,
      limit: { coinVideoLimitPerDay: 0, luckyDrawLimitPerDay: 0, aiUndressLimitPerDay: 0, downloadLimitPerDay: 0 },
      remain: { todayCoinVideoCount: 0, todayLuckyDrawCount: 0, todayAiUndressCount: 0, todayDownloadCount: 0 },
    },
  };
}
function sendEncrypted(request, response, data) {
  request.resume();
  sendJson(request, response, 200, encryptedResponse(data));
}

const ADMIN_USER = process.env.HG_ADMIN_USER || 'admin';
const ADMIN_PASSWORD = String(process.env.HG_ADMIN_PASSWORD || '');
if (!ADMIN_PASSWORD) console.warn('[security] HG_ADMIN_PASSWORD is not set; admin login disabled');
const ADMIN_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const adminSessions = new Map();
const adminLoginAttempts = new Map();
const adminLoginIpAttempts = new Map();

function adminClientIp(request) {
  const headers = request.headers || {};
  // Service is behind local Caddy only; never trust client-controlled cf-connecting-ip/x-real-ip.
  // Caddy sets/appends X-Forwarded-For with the real peer; use the right-most hop it appended.
  const xff = String(headers['x-forwarded-for'] || '').split(',').map((v) => v.trim()).filter(Boolean);
  if (xff.length) return xff[xff.length - 1].slice(0, 64);
  return String((request.socket && request.socket.remoteAddress) || 'unknown').slice(0, 64);
}

function adminLoginBlocked(entry) {
  return Boolean(entry && entry.blockedUntil && entry.blockedUntil > Date.now());
}

function sendAdminJson(request, response, status, payload) {
  const body = Buffer.from(JSON.stringify(payload));
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': body.length,
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  response.end(request.method === 'HEAD' ? undefined : body);
}

function adminRecordAudit(action, target, detail, adminUser) {
  if (!Array.isArray(appState.adminAuditLogs)) appState.adminAuditLogs = [];
  appState.adminAuditLogs.unshift({
    at: new Date().toISOString(),
    admin: adminUser || ADMIN_USER,
    action,
    target: target ? String(target) : '',
    detail: detail && typeof detail === 'object' ? detail : { note: String(detail || '') },
  });
  if (appState.adminAuditLogs.length > 1000) appState.adminAuditLogs.length = 1000;
  console.log('[admin-action]', action, target || '');
}

function adminPasswordMatches(input) {
  const a = Buffer.from(String(input || ''));
  const b = Buffer.from(String(ADMIN_PASSWORD || ''));
  if (!b.length || a.length !== b.length) return false;
  try { return crypto.timingSafeEqual(a, b); } catch { return false; }
}

function adminAuth(request) {
  const authHeader = String(request.headers.authorization || '');
  const token = authHeader.toLowerCase().startsWith('bearer ') ? authHeader.slice(7).trim() : String(request.headers['x-admin-token'] || '').trim();
  if (!token) return null;
  const session = adminSessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    adminSessions.delete(token);
    return null;
  }
  session.expiresAt = Date.now() + ADMIN_SESSION_TTL_MS;
  return { token, user: session.user, expiresAt: session.expiresAt };
}

function adminParsePage(searchParams, defaultSize = 20) {
  const page = Math.max(1, parseInt(searchParams.get('page'), 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize'), 10) || defaultSize));
  return { page, pageSize };
}

function adminPaginate(list, page, pageSize) {
  const total = list.length;
  const start = (page - 1) * pageSize;
  return { list: list.slice(start, start + pageSize), total, page, pageSize, hasNext: start + pageSize < total };
}

function adminUserSummary(u) {
  const wallet = (u && u.wallet) || {};
  const vip = (u && u.vip) || {};
  const profile = (u && u.profile) || {};
  const presale = (u && u.presale) || {};
  const uid = Number((u && u.uid) || 0);
  const expireAt = Number(vip.expireAt || 0);
  return {
    uid,
    name: profile.name || `用户${uid}`,
    portrait: profile.portrait || '',
    mobile: profile.mobile || '',
    email: profile.email || '',
    createdAt: u.createdAt || '',
    updatedAt: u.updatedAt || '',
    vipActive: Number(vip.level || 0) > 0 && expireAt > Date.now(),
    vipLevel: Number(vip.level || 0),
    vipName: vip.name || '',
    vipExpireAt: expireAt > 0 ? new Date(expireAt).toISOString() : '',
    coins: Number(wallet.amount || 0),
    fruitCoin: Number(wallet.fruitCoin || 0),
    integral: Number(wallet.integral || 0),
    downloadCount: Number(wallet.downloadCount || 0),
    downloadTodayCount: Number(wallet.downloadTodayCount || 0),
    downloadRemain: Number(wallet.downloadRemain || 0),
    presaleStatus: Number(presale.status || 0),
    invitedBy: u.invitedBy || '',
    myInviteCode: u.myInviteCode || '',
    orderCount: Array.isArray(u.orders) ? u.orders.length : 0,
    transactionCount: Array.isArray(u.transactions) ? u.transactions.length : 0,
  };
}

function adminUserDetail(u) {
  const summary = adminUserSummary(u);
  const wallet = (u && u.wallet) || {};
  return {
    ...summary,
    profile: (u && u.profile) || {},
    wallet,
    vip: (u && u.vip) || {},
    presale: (u && u.presale) || {},
    checkin: (u && u.checkin) || {},
    taskState: (u && u.taskState) || {},
    invitedBy: u.invitedBy || '',
    inviterCode: u.inviterCode || '',
    inviteCode: u.inviteCode || '',
    invitedAt: u.invitedAt || '',
    inviteRecords: Array.isArray(u.inviteRecords) ? u.inviteRecords : [],
    orders: Array.isArray(u.orders) ? u.orders.slice(0, 50) : [],
    transactions: Array.isArray(u.transactions) ? u.transactions.slice(0, 50) : [],
    withdrawals: Array.isArray(u.withdrawals) ? u.withdrawals : [],
    coupons: Array.isArray(u.coupons) ? u.coupons : [],
    integralRecords: Array.isArray(u.integralRecords) ? u.integralRecords.slice(0, 50) : [],
    exchangeRecords: Array.isArray(u.exchangeRecords) ? u.exchangeRecords.slice(0, 50) : [],
    stats: {
      unlocks: Object.keys(u.unlocks || {}).length,
      dramaUnlocks: Object.keys(u.dramaUnlocks || {}).length,
      likes: Object.keys(u.likes || {}).length,
      collects: Object.keys(u.collects || {}).length,
      follows: Object.keys(u.follows || {}).length,
      mediaBookshelf: Object.keys(u.mediaBookshelf || {}).length,
      mediaBuys: Object.keys(u.mediaBuys || {}).length,
      feedback: Array.isArray(u.feedback) ? u.feedback.length : 0,
    },
  };
}

function adminAllUsers() {
  return Object.values(appState.users || {}).filter((u) => u && typeof u === 'object');
}

function adminAllOrders() {
  const list = [];
  for (const u of adminAllUsers()) {
    const profile = u.profile || {};
    for (const o of (Array.isArray(u.orders) ? u.orders : [])) {
      if (!o || typeof o !== 'object') continue;
      list.push({ ...o, uid: Number(u.uid || 0), name: profile.name || `用户${u.uid}` });
    }
  }
  list.sort((a, b) => new Date(b.createdAt || b.at || 0) - new Date(a.createdAt || a.at || 0));
  return list;
}

function adminAllTransactions() {
  const list = [];
  for (const u of adminAllUsers()) {
    const profile = u.profile || {};
    for (const t of (Array.isArray(u.transactions) ? u.transactions : [])) {
      if (!t || typeof t !== 'object') continue;
      list.push({ ...t, uid: Number(u.uid || 0), name: profile.name || `用户${u.uid}` });
    }
  }
  list.sort((a, b) => new Date(b.at || b.createdAt || 0) - new Date(a.at || a.createdAt || 0));
  return list;
}

function adminAllWithdrawals() {
  const list = [];
  for (const u of adminAllUsers()) {
    const profile = u.profile || {};
    for (const w of (Array.isArray(u.withdrawals) ? u.withdrawals : [])) {
      if (!w || typeof w !== 'object') continue;
      list.push({ ...w, uid: Number(u.uid || 0), name: profile.name || `用户${u.uid}` });
    }
  }
  list.sort((a, b) => new Date(b.createdAt || b.at || 0) - new Date(a.createdAt || a.at || 0));
  return list;
}


function adminModulesView() {
  const settings = adminEnsureSettings();
  return Object.keys(ADMIN_MODULE_DEFAULTS).map((key) => {
    const cur = settings.modules[key] || {};
    const def = ADMIN_MODULE_DEFAULTS[key];
    return {
      key,
      title: cur.title || def.title,
      enabled: cur.enabled !== false,
      desc: cur.desc || def.desc,
      defaultEnabled: def.enabled !== false,
      updatedAt: cur.updatedAt || null,
    };
  });
}

function adminVipProductsView() {
  const out = [];
  const groups = LOCAL_VIP_PRODUCT && Array.isArray(LOCAL_VIP_PRODUCT.list) ? LOCAL_VIP_PRODUCT.list : [];
  for (const group of groups) {
    if (!group || typeof group !== 'object') continue;
    const items = Array.isArray(group.list) ? group.list : (Array.isArray(group.productList) ? group.productList : (Array.isArray(group.products) ? group.products : []));
    for (const item of items) {
      if (!item || typeof item !== 'object') continue;
      out.push({
        productID: item.productID || '',
        productName: item.productName || item.newName || '',
        position: group.position || group.positionName || '',
        productType: Number(item.productType || item.type || 0),
        vipLevel: Number(item.vipLevel || 0),
        duration: Number(item.duration || 0),
        originalPrice: Number(item.originalPrice || 0),
        discountedPrice: Number(item.discountedPrice || item.price || 0),
        desc: item.desc || '',
      });
    }
  }
  return out;
}

function adminProductsView() {
  return {
    vipProducts: adminVipProductsView(),
    rechargePackages: (RECHARGE_PACKAGES || []).map((p) => ({ ...p })),
    presaleProductId: PRESALE_PRODUCT_ID,
  };
}

function adminTasksView() {
  return {
    daily: (LOCAL_DAILY_TASKS || []).map((t) => ({ ...t })),
    once: (LOCAL_ONCE_TASKS || []).map((t) => ({ ...t })),
    checkinRewards: (LOCAL_CHECKIN_REWARDS || []).map((r) => ({ ...r })),
  };
}

function adminFeatureStats() {
  const users = adminAllUsers();
  const sumKeys = (field) => users.reduce((n, u) => n + Object.keys((u && u[field] && typeof u[field] === 'object') ? u[field] : {}).length, 0);
  return {
    users: users.length,
    videoUnlocks: sumKeys('unlocks'),
    dramaUnlocks: sumKeys('dramaUnlocks'),
    mediaBuys: sumKeys('mediaBuys'),
    mediaBookshelf: sumKeys('mediaBookshelf'),
    posts: Array.isArray(appState.socialPosts) ? appState.socialPosts.length : 0,
    comments: Array.isArray(appState.socialComments) ? appState.socialComments.length : 0,
    feedback: Array.isArray(appState.feedback) ? appState.feedback.length : 0,
    withdrawals: adminAllWithdrawals().length,
    checkinUsers: users.filter((u) => u && u.checkin && u.checkin.lastDate).length,
    invitedUsers: users.filter((u) => u && u.invitedBy).length,
    taskCompleted: users.reduce((n, u) => n + (u && u.taskState && u.taskState.once && typeof u.taskState.once === 'object' ? Object.values(u.taskState.once).filter(Boolean).length : 0), 0),
  };
}

function adminPaymentChannelsView() {
  const settings = adminEnsureSettings();
  const orders = adminAllOrders();
  const channels = PAY_CHANNEL_KEYS.map((key) => {
    const c = settings.paymentChannels[key];
    const list = orders.filter((o) => String(o.payChannel || '') === key);
    const paid = list.filter((o) => Number(o.payStatus || o.status || 0) >= 1);
    return {
      ...c,
      callbackPath: `/api/pay/callback/${key}`,
      mockPath: `/pay/mock/{orderId}`,
      stats: {
        orders: list.length,
        paidOrders: paid.length,
        pendingOrders: list.filter((o) => Number(o.status || o.payStatus || 0) === 0).length,
        paidAmount: paid.reduce((sum, o) => sum + Number(o.money || 0), 0),
      },
    };
  });
  const paidOrders = orders.filter((o) => Number(o.payStatus || o.status || 0) >= 1);
  const pendingOrders = orders.filter((o) => Number(o.status || o.payStatus || 0) === 0);
  return {
    channels,
    summary: {
      totalOrders: orders.length,
      paidOrders: paidOrders.length,
      pendingOrders: pendingOrders.length,
      paidAmount: paidOrders.reduce((sum, o) => sum + Number(o.money || 0), 0),
    },
    modes: [
      { key: 'mock', name: '模拟支付（当前可用）', desc: '使用本地签名支付页，支付后自动回调结算' },
      { key: 'external', name: '外部支付（真实通道预留）', desc: '按 checkoutUrl 模板跳转，回调走 /api/pay/callback/<channel>' },
      { key: 'disabled', name: '停用', desc: '客户端选择该通道时回退到其他可用通道' },
    ],
    callbackNote: '真实支付回调统一走 POST /api/pay/callback/<channel>；签名使用通道 callbackSecret，未配置时回退环境变量 HG_PAY_CALLBACK_SECRET，HMAC-SHA256 校验请求体。',
  };
}

function adminContentPayload() {
  const records = (Array.isArray(HOME_VIDEOS) ? HOME_VIDEOS : []).map((v) => ({
    id: v.id, title: v.title, playTime: v.playTime, status: v.status,
    sourceURL: v.sourceURL, cover: v.cover, playCount: v.playCount,
    publisher: v.publisher && v.publisher.name || '',
  }));
  const uploadsDir = path.join(__dirname, 'media', 'uploads');
  let uploads = [];
  try { uploads = fs.readdirSync(uploadsDir).map((f) => ({ name: f })); } catch {}
  return {
    localVideos: records,
    localVideoCount: records.length,
    uploadsCount: uploads.length,
    uploads: uploads.slice(0, 100),
    mediaNote: '线上真实短视频/短剧由官方接口代理，不落本地，后台只读展示本地测试内容与上传统计。',
    modules: adminModulesView(),
    stats: adminFeatureStats(),
    products: adminProductsView(),
    tasks: adminTasksView(),
    paymentChannels: adminPaymentChannelsView(),
    capabilities: {
      im: { mode: 'local', officialAvailable: true, note: '当前本地占位；官方 IM 只能提供单一官方账号 IM token，暂不能为每个业务用户签发独立 token。' },
      live: { source: 'official_proxy', note: 'POST /api/app/live/* 代理官方接口，支持模块/主播列表/观看/推荐。' },
      ai: { source: 'official_proxy', note: 'AI 模块列表与工具走官方代理与本地权益控制。' },
      ads: { enabled: false, note: '已按要求关闭广告模块，/api/app/ads/* 固定返回空。' },
    },
  };
}

async function handleAdminApi(request, response, pathname, searchParams) {
  const method = request.method || 'GET';
  const isRead = method === 'GET' || method === 'HEAD';

  if (pathname === '/api/admin/login') {
    if (method !== 'POST') {
      request.resume();
      sendAdminJson(request, response, 405, { success: false, msg: 'method not allowed' });
      return;
    }
    const remoteIp = adminClientIp(request);
    let body;
    try { body = await readJsonBody(request, 8192); } catch { sendAdminJson(request, response, 400, { success: false, msg: '请求格式错误' }); return; }
    const username = String((body && body.username) || '').slice(0, 64);
    const attemptKey = `${username.toLowerCase()}|${remoteIp}`;
    const attempt = adminLoginAttempts.get(attemptKey);
    const ipAttempt = adminLoginIpAttempts.get(remoteIp);
    if (adminLoginBlocked(attempt) || adminLoginBlocked(ipAttempt)) {
      sendAdminJson(request, response, 429, { success: false, msg: '登录失败次数过多，请稍后再试' });
      return;
    }
    const usernameOK = username === String(ADMIN_USER);
    const passwordOK = adminPasswordMatches(body && body.password);
    if (!usernameOK || !passwordOK) {
      const count = (attempt && attempt.count || 0) + 1;
      adminLoginAttempts.set(attemptKey, count >= 5 ? { count, blockedUntil: Date.now() + 10 * 60 * 1000 } : { count, blockedUntil: 0 });
      const ipCount = (ipAttempt && ipAttempt.count || 0) + 1;
      adminLoginIpAttempts.set(remoteIp, ipCount >= 20 ? { count: ipCount, blockedUntil: Date.now() + 10 * 60 * 1000 } : { count: ipCount, blockedUntil: 0 });
      console.log('[admin-login] failed', remoteIp, username.slice(0, 32), count, 'ipCount', ipCount);
      sendAdminJson(request, response, 401, { success: false, msg: '账号或密码错误' });
      return;
    }
    adminLoginAttempts.delete(attemptKey);
    adminLoginIpAttempts.delete(remoteIp);
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = Date.now() + ADMIN_SESSION_TTL_MS;
    adminSessions.set(token, { user: String(ADMIN_USER), expiresAt });
    console.log('[admin-login] ok');
    sendAdminJson(request, response, 200, { success: true, token, user: String(ADMIN_USER), expiresAt: new Date(expiresAt).toISOString() });
    return;
  }

  const auth = adminAuth(request);
  if (!auth) {
    request.resume();
    sendAdminJson(request, response, 401, { success: false, msg: '未登录或登录已过期' });
    return;
  }

  if (pathname === '/api/admin/logout') {
    request.resume();
    adminSessions.delete(auth.token);
    sendAdminJson(request, response, 200, { success: true, msg: '已退出' });
    return;
  }

  if (pathname === '/api/admin/me') {
    request.resume();
    sendAdminJson(request, response, 200, { success: true, data: { user: auth.user, expiresAt: new Date(auth.expiresAt).toISOString() } });
    return;
  }

  if (isRead) {
    if (pathname === '/api/admin/overview') {
      const users = adminAllUsers();
      const todayKey = localDateKey(new Date());
      const orders = adminAllOrders();
      const transactions = adminAllTransactions();
      const withdrawals = adminAllWithdrawals();
      const todayUsers = users.filter((u) => u.createdAt && localDateKey(new Date(u.createdAt)) === todayKey).length;
      const vipCount = users.filter((u) => adminUserSummary(u).vipActive).length;
      const totalCoins = users.reduce((sum, u) => sum + Number((u.wallet && u.wallet.amount) || 0), 0);
      const totalIntegral = users.reduce((sum, u) => sum + Number((u.wallet && u.wallet.integral) || 0), 0);
      const paidOrders = orders.filter((o) => Number(o.payStatus || o.status || 0) >= 1);
      const totalMoney = paidOrders.reduce((sum, o) => sum + Number(o.money || 0), 0);
      const pendingFeedback = (Array.isArray(appState.feedback) ? appState.feedback : []).filter((f) => f && Number(f.status || 1) !== 2 && Number(f.status || 1) !== 3).length;
      const pendingWithdrawals = withdrawals.filter((w) => Number(w.status || 1) === 1).length;
      sendAdminJson(request, response, 200, {
        success: true,
        data: {
          users: users.length,
          todayUsers,
          vipUsers: vipCount,
          totalCoins,
          totalIntegral,
          orders: orders.length,
          paidOrders: paidOrders.length,
          totalMoney,
          transactions: transactions.length,
          posts: Array.isArray(appState.socialPosts) ? appState.socialPosts.length : 0,
          comments: Array.isArray(appState.socialComments) ? appState.socialComments.length : 0,
          feedback: Array.isArray(appState.feedback) ? appState.feedback.length : 0,
          pendingFeedback,
          withdrawals: withdrawals.length,
          pendingWithdrawals,
          redeemCodes: Object.keys(ensureRedeemCodes()).length,
          stateFile: STATE_FILE || '',
          stateSize: STATE_FILE && fs.existsSync(STATE_FILE) ? fs.statSync(STATE_FILE).size : 0,
          updatedAt: new Date().toISOString(),
          recentUsers: users.map(adminUserSummary).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 8),
          recentOrders: orders.slice(0, 10),
          recentTransactions: transactions.slice(0, 10),
        },
      });
      return;
    }

    if (pathname === '/api/admin/users') {
      const keyword = String(searchParams.get('keyword') || '').trim().toLowerCase();
      const vipFilter = String(searchParams.get('vip') || 'all');
      const { page, pageSize } = adminParsePage(searchParams, 20);
      let list = adminAllUsers().map(adminUserSummary);
      if (keyword) list = list.filter((u) => String(u.uid).includes(keyword) || String(u.name).toLowerCase().includes(keyword) || String(u.mobile).includes(keyword) || String(u.invitedBy).toLowerCase().includes(keyword) || String(u.myInviteCode).toLowerCase().includes(keyword));
      if (vipFilter === 'vip') list = list.filter((u) => u.vipActive);
      else if (vipFilter === 'normal') list = list.filter((u) => !u.vipActive);
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0) || b.uid - a.uid);
      const paged = adminPaginate(list, page, pageSize);
      sendAdminJson(request, response, 200, { success: true, data: { ...paged, keyword, vip: vipFilter } });
      return;
    }

    if (pathname === '/api/admin/user') {
      const uid = Number(searchParams.get('uid') || 0);
      const u = appState.users && appState.users[String(uid)];
      if (!u) { sendAdminJson(request, response, 404, { success: false, msg: '用户不存在' }); return; }
      sendAdminJson(request, response, 200, { success: true, data: { user: adminUserDetail(u), audit: (appState.adminAuditLogs || []).filter((a) => String(a.target || '') === String(uid)).slice(0, 20) } });
      return;
    }

    if (pathname === '/api/admin/payment-channels') {
      sendAdminJson(request, response, 200, { success: true, data: adminPaymentChannelsView() });
      return;
    }

    if (pathname === '/api/admin/modules') {
      sendAdminJson(request, response, 200, { success: true, data: { modules: adminModulesView(), stats: adminFeatureStats(), products: adminProductsView(), tasks: adminTasksView() } });
      return;
    }

    if (pathname === '/api/admin/orders') {
      const keyword = String(searchParams.get('keyword') || '').trim().toLowerCase();
      const { page, pageSize } = adminParsePage(searchParams, 20);
      let list = adminAllOrders();
      if (keyword) list = list.filter((o) => String(o.orderId || '').toLowerCase().includes(keyword) || String(o.name || '').toLowerCase().includes(keyword) || String(o.uid).includes(keyword) || String(o.packageName || '').toLowerCase().includes(keyword));
      const paged = adminPaginate(list, page, pageSize);
      sendAdminJson(request, response, 200, { success: true, data: paged });
      return;
    }

    if (pathname === '/api/admin/transactions') {
      const keyword = String(searchParams.get('keyword') || '').trim().toLowerCase();
      const type = String(searchParams.get('type') || '').trim();
      const { page, pageSize } = adminParsePage(searchParams, 30);
      let list = adminAllTransactions();
      if (type) list = list.filter((t) => String(t.type || '') === type);
      if (keyword) list = list.filter((t) => String(t.name || '').toLowerCase().includes(keyword) || String(t.uid).includes(keyword) || String(t.title || '').toLowerCase().includes(keyword) || String(t.videoId || '').toLowerCase().includes(keyword) || String(t.orderId || '').toLowerCase().includes(keyword));
      sendAdminJson(request, response, 200, { success: true, data: adminPaginate(list, page, pageSize) });
      return;
    }

    if (pathname === '/api/admin/community') {
      const tab = String(searchParams.get('tab') || 'posts');
      const keyword = String(searchParams.get('keyword') || '').trim().toLowerCase();
      const { page, pageSize } = adminParsePage(searchParams, 20);
      let list = [];
      if (tab === 'posts') {
        list = (appState.socialPosts || []).map((p) => ({ ...p, name: p.name || ((p.profile && p.profile.name) || `用户${p.uid || ''}`) }));
        if (keyword) list = list.filter((p) => String(p.id || '').toLowerCase().includes(keyword) || String(p.content || '').toLowerCase().includes(keyword) || String(p.uid).includes(keyword));
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      } else if (tab === 'comments') {
        list = (appState.socialComments || []).map((c) => ({ ...c }));
        if (keyword) list = list.filter((c) => String(c.id || '').toLowerCase().includes(keyword) || String(c.content || '').toLowerCase().includes(keyword) || String(c.uid).includes(keyword));
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      } else if (tab === 'feedback') {
        list = (Array.isArray(appState.feedback) ? appState.feedback : []).map((f) => ({ ...f }));
        if (keyword) list = list.filter((f) => String(f.id || '').toLowerCase().includes(keyword) || String(f.content || '').toLowerCase().includes(keyword) || String(f.uid).includes(keyword) || String(f.contact || '').toLowerCase().includes(keyword));
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      } else {
        sendAdminJson(request, response, 400, { success: false, msg: 'tab 参数无效' });
        return;
      }
      sendAdminJson(request, response, 200, { success: true, data: { tab, ...adminPaginate(list, page, pageSize) } });
      return;
    }

    if (pathname === '/api/admin/withdrawals') {
      const status = String(searchParams.get('status') || '').trim();
      const keyword = String(searchParams.get('keyword') || '').trim().toLowerCase();
      const { page, pageSize } = adminParsePage(searchParams, 20);
      let list = adminAllWithdrawals();
      if (status) list = list.filter((w) => String(w.status) === status);
      if (keyword) list = list.filter((w) => String(w.id || w.orderId || '').toLowerCase().includes(keyword) || String(w.name || '').toLowerCase().includes(keyword) || String(w.uid).includes(keyword) || String(w.account || '').toLowerCase().includes(keyword));
      sendAdminJson(request, response, 200, { success: true, data: adminPaginate(list, page, pageSize) });
      return;
    }

    if (pathname === '/api/admin/redeem-codes') {
      const codes = Object.values(ensureRedeemCodes()).map((c) => ({ ...c }));
      codes.sort((a, b) => String(a.code || '').localeCompare(String(b.code || '')));
      sendAdminJson(request, response, 200, { success: true, data: { list: codes, total: codes.length } });
      return;
    }

    if (pathname === '/api/admin/content') {
      sendAdminJson(request, response, 200, { success: true, data: adminContentPayload() });
      return;
    }

    if (pathname === '/api/admin/audit') {
      const { page, pageSize } = adminParsePage(searchParams, 50);
      const list = Array.isArray(appState.adminAuditLogs) ? appState.adminAuditLogs : [];
      sendAdminJson(request, response, 200, { success: true, data: adminPaginate(list, page, pageSize) });
      return;
    }

    sendAdminJson(request, response, 404, { success: false, msg: '后台接口不存在' });
    return;
  }

  if (method !== 'POST') {
    request.resume();
    sendAdminJson(request, response, 405, { success: false, msg: 'method not allowed' });
    return;
  }

  let body;
  try { body = await readJsonBody(request, 2 * 1024 * 1024); } catch { sendAdminJson(request, response, 400, { success: false, msg: '请求格式错误或内容过大' }); return; }
  const payload = body && typeof body === 'object' ? body : {};

  if (pathname === '/api/admin/user/update') {
    const uid = Number(payload.uid || 0);
    const u = appState.users && appState.users[String(uid)];
    if (!u) { sendAdminJson(request, response, 404, { success: false, msg: '用户不存在' }); return; }
    const action = String(payload.action || '');
    const now = new Date().toISOString();
    if (action === 'adjustWallet') {
      const wallet = u.wallet || (u.wallet = emptyWallet(uid));
      const deltaCoins = Math.trunc(Number(payload.deltaCoins || 0)) || 0;
      const deltaIntegral = Math.trunc(Number(payload.deltaIntegral || 0)) || 0;
      const deltaDownload = Math.trunc(Number(payload.deltaDownload || 0)) || 0;
      if (!deltaCoins && !deltaIntegral && !deltaDownload) { sendAdminJson(request, response, 400, { success: false, msg: '调整数值不能全为 0' }); return; }
      if (Number(wallet.amount || 0) + deltaCoins < 0 || Number(wallet.integral || 0) + deltaIntegral < 0 || Number(wallet.downloadRemain || 0) + deltaDownload < 0) {
        sendAdminJson(request, response, 400, { success: false, msg: '调整后余额不能小于 0' }); return;
      }
      if (deltaCoins) {
        wallet.amount = Number(wallet.amount || 0) + deltaCoins;
        wallet.fruitCoin = Number(wallet.fruitCoin || 0) + deltaCoins;
      }
      if (deltaIntegral) wallet.integral = Number(wallet.integral || 0) + deltaIntegral;
      if (deltaDownload) {
        wallet.downloadRemain = Number(wallet.downloadRemain || 0) + deltaDownload;
      }
      u.transactions = Array.isArray(u.transactions) ? u.transactions : [];
      u.transactions.unshift({ type: 'admin_adjust', title: '后台调整余额', coins: deltaCoins, integral: deltaIntegral, download: deltaDownload, at: now, operator: auth.user });
      if (u.transactions.length > 200) u.transactions.length = 200;
      adminRecordAudit('user.adjustWallet', uid, { deltaCoins, deltaIntegral, deltaDownload }, auth.user);
      saveAppState();
      sendAdminJson(request, response, 200, { success: true, msg: '余额调整成功', data: adminUserDetail(u) });
      return;
    }
    if (action === 'setVip') {
      const vip = u.vip || (u.vip = { level: 0, name: '', expireAt: 0, productID: '', allGoldVideoFree: false, goldVideoFreeLimit: 0, updatedAt: null });
      const disable = Boolean(payload.disable) || (Number(payload.level || 0) === 0 && Number(payload.days || 0) === 0);
      if (disable) {
        vip.level = 0; vip.name = ''; vip.expireAt = 0; vip.updatedAt = now;
        adminRecordAudit('user.setVip', uid, { disabled: true }, auth.user);
      } else {
        const days = Math.min(99999, Math.max(1, Math.trunc(Number(payload.days || 30)) || 30));
        const level = Math.min(99, Math.max(1, Math.trunc(Number(payload.level || 1)) || 1));
        const name = String(payload.name || vip.name || 'VIP会员').trim().slice(0, 64) || 'VIP会员';
        vip.level = level; vip.name = name; vip.expireAt = Date.now() + days * 86400000; vip.updatedAt = now;
        adminRecordAudit('user.setVip', uid, { days, level, name }, auth.user);
      }
      saveAppState();
      sendAdminJson(request, response, 200, { success: true, msg: disable ? '已关闭会员' : '会员已更新', data: adminUserDetail(u) });
      return;
    }
    if (action === 'setPresale') {
      const status = Math.min(2, Math.max(0, Math.trunc(Number(payload.status || 0)) || 0));
      const presale = u.presale || (u.presale = { status: 0, balancePayment: false, oid: '', updatedAt: null });
      presale.status = status; presale.balancePayment = status >= 2; presale.updatedAt = now;
      adminRecordAudit('user.setPresale', uid, { status }, auth.user);
      saveAppState();
      sendAdminJson(request, response, 200, { success: true, msg: '预售状态已更新', data: adminUserDetail(u) });
      return;
    }
    if (action === 'unbindInvite') {
      const oldCode = u.invitedBy || u.inviterCode || '';
      delete u.invitedBy; delete u.inviterCode; delete u.inviteCode; delete u.invitedAt;
      for (const other of adminAllUsers()) {
        if (Array.isArray(other.inviteRecords)) other.inviteRecords = other.inviteRecords.filter((r) => !(r && String(r.uid) === String(uid)));
      }
      adminRecordAudit('user.unbindInvite', uid, { oldCode }, auth.user);
      saveAppState();
      sendAdminJson(request, response, 200, { success: true, msg: '已解除邀请绑定', data: adminUserDetail(u) });
      return;
    }
    if (action === 'updateProfile') {
      const profile = u.profile || (u.profile = {});
      for (const [field, max] of [['name', 64], ['summary', 500], ['mobile', 32], ['email', 128], ['region', 64], ['city', 64], ['gender', 8], ['birthday', 32]]) {
        if (payload[field] !== undefined) profile[field] = String(payload[field] || '').slice(0, max);
      }
      adminRecordAudit('user.updateProfile', uid, { fields: Object.keys(payload).filter((k) => k !== 'uid' && k !== 'action') }, auth.user);
      saveAppState();
      sendAdminJson(request, response, 200, { success: true, msg: '资料已更新', data: adminUserDetail(u) });
      return;
    }
    sendAdminJson(request, response, 400, { success: false, msg: '不支持的操作' });
    return;
  }

  if (pathname === '/api/admin/payment-channel/save') {
    const key = normalizePayChannelKey(payload.key);
    if (!PAY_CHANNEL_KEYS.includes(key)) { sendAdminJson(request, response, 400, { success: false, msg: '支付通道 key 无效，仅支持 alipay / wechat / usdt' }); return; }
    const settings = adminEnsureSettings();
    const current = settings.paymentChannels[key];
    const next = { ...current, key };
    if (payload.enabled !== undefined) next.enabled = Boolean(payload.enabled);
    if (payload.mode !== undefined) {
      const mode = String(payload.mode || '').trim();
      if (!['mock', 'external', 'disabled'].includes(mode)) { sendAdminJson(request, response, 400, { success: false, msg: 'mode 仅支持 mock / external / disabled' }); return; }
      next.mode = mode;
    }
    const textFields = ['name', 'appId', 'merchantId', 'gateway', 'privateKey', 'publicKey', 'checkoutUrl', 'notifyUrl', 'returnUrl', 'callbackSecret', 'remark', 'mchId', 'apiV3Key', 'certSerial', 'network', 'address', 'apiKey', 'rate'];
    for (const field of textFields) {
      if (payload[field] !== undefined) {
        const limit = field === 'privateKey' || field === 'publicKey' || field === 'apiV3Key' ? 8192 : 512;
        next[field] = String(payload[field] === null ? '' : payload[field]).trim().slice(0, limit);
      }
    }
    if (!String(next.name || '').trim()) next.name = PAY_CHANNEL_DEFAULTS[key].name;
    next.updatedAt = new Date().toISOString();
    settings.paymentChannels[key] = next;
    adminRecordAudit('paymentChannel.save', key, { enabled: next.enabled, mode: next.mode, name: next.name, checkoutConfigured: Boolean(next.checkoutUrl), secretConfigured: Boolean(next.callbackSecret) }, auth.user);
    saveAppState();
    sendAdminJson(request, response, 200, { success: true, msg: '支付通道已保存', data: adminPaymentChannelsView() });
    return;
  }

  if (pathname === '/api/admin/module/save') {
    const key = String(payload.key || '').trim();
    if (!Object.prototype.hasOwnProperty.call(ADMIN_MODULE_DEFAULTS, key)) { sendAdminJson(request, response, 400, { success: false, msg: '模块不存在' }); return; }
    const settings = adminEnsureSettings();
    const current = settings.modules[key];
    const def = ADMIN_MODULE_DEFAULTS[key];
    if (payload.enabled !== undefined) current.enabled = Boolean(payload.enabled);
    if (payload.title !== undefined) current.title = String(payload.title || def.title).trim().slice(0, 64) || def.title;
    if (payload.desc !== undefined) current.desc = String(payload.desc || def.desc).trim().slice(0, 200) || def.desc;
    current.updatedAt = new Date().toISOString();
    settings.modules[key] = current;
    adminRecordAudit('module.save', key, { enabled: current.enabled, title: current.title }, auth.user);
    saveAppState();
    sendAdminJson(request, response, 200, { success: true, msg: '模块配置已保存', data: adminModulesView() });
    return;
  }

  if (pathname === '/api/admin/order/settle') {
    const orderId = String(payload.orderId || payload.id || '').trim();
    if (!orderId) { sendAdminJson(request, response, 400, { success: false, msg: '缺少订单号' }); return; }
    const found = findOrderById(orderId);
    if (!found) { sendAdminJson(request, response, 404, { success: false, msg: '订单不存在' }); return; }
    const channel = normalizePayChannelKey(payload.channel) || normalizePayChannelKey(found.order.payChannel) || 'manual';
    const settled = settlePendingOrder(orderId, { channel, paidAmount: found.order.money });
    if (!settled.ok) { sendAdminJson(request, response, 409, { success: false, msg: settled.msg || '订单状态异常' }); return; }
    if (!settled.alreadyPaid) {
      adminRecordAudit('order.settle', orderId, { uid: found.user.uid, money: found.order.money, channel }, auth.user);
      saveAppState();
    }
    sendAdminJson(request, response, 200, { success: true, msg: settled.alreadyPaid ? '订单已支付，无需重复处理' : '订单已标记为已支付', data: found.order });
    return;
  }

  if (pathname === '/api/admin/post/delete') {
    const id = String(payload.id || '');
    const before = Array.isArray(appState.socialPosts) ? appState.socialPosts.length : 0;
    appState.socialPosts = (appState.socialPosts || []).filter((p) => !(p && String(p.id) === id));
    const removed = before - appState.socialPosts.length;
    if (removed) {
      appState.socialComments = (appState.socialComments || []).filter((c) => !(c && String(c.contentId || '') === id));
      adminRecordAudit('post.delete', id, {}, auth.user);
      saveAppState();
    }
    sendAdminJson(request, response, 200, { success: true, removed, msg: removed ? '已删除' : '未找到帖子' });
    return;
  }

  if (pathname === '/api/admin/comment/delete') {
    const id = String(payload.id || '');
    const before = appState.socialComments ? appState.socialComments.length : 0;
    let contentId = '';
    for (const c of (appState.socialComments || [])) if (c && String(c.id) === id) { contentId = String(c.contentId || ''); break; }
    appState.socialComments = (appState.socialComments || []).filter((c) => !(c && String(c.id) === id));
    const removed = before - appState.socialComments.length;
    if (removed) {
      if (contentId) {
        const post = (appState.socialPosts || []).find((p) => p && String(p.id) === contentId);
        if (post && typeof post.commentCount === 'number' && post.commentCount > 0) post.commentCount -= 1;
      }
      adminRecordAudit('comment.delete', id, {}, auth.user);
      saveAppState();
    }
    sendAdminJson(request, response, 200, { success: true, removed, msg: removed ? '已删除' : '未找到评论' });
    return;
  }

  if (pathname === '/api/admin/feedback/update') {
    const id = String(payload.id || '');
    const status = Math.trunc(Number(payload.status || 0));
    if (![1, 2, 3].includes(status)) { sendAdminJson(request, response, 400, { success: false, msg: '状态无效' }); return; }
    let updated = 0;
    for (const f of (Array.isArray(appState.feedback) ? appState.feedback : [])) {
      if (f && String(f.id) === id) { f.status = status; f.updatedAt = new Date().toISOString(); updated += 1; }
    }
    for (const u of adminAllUsers()) {
      if (!Array.isArray(u.feedback)) continue;
      for (const f of u.feedback) {
        if (f && String(f.id) === id) { f.status = status; f.updatedAt = new Date().toISOString(); updated += 1; }
      }
    }
    if (updated) { adminRecordAudit('feedback.update', id, { status }, auth.user); saveAppState(); }
    sendAdminJson(request, response, 200, { success: true, updated, msg: updated ? '状态已更新' : '未找到反馈' });
    return;
  }

  if (pathname === '/api/admin/withdrawal/update') {
    const uid = Number(payload.uid || 0);
    const id = String(payload.id || payload.orderId || '');
    const status = Math.trunc(Number(payload.status || 0));
    if (![2, 3].includes(status)) { sendAdminJson(request, response, 400, { success: false, msg: '状态仅支持 2 通过 / 3 拒绝' }); return; }
    const u = appState.users && appState.users[String(uid)];
    if (!u || !Array.isArray(u.withdrawals)) { sendAdminJson(request, response, 404, { success: false, msg: '用户或提现记录不存在' }); return; }
    const item = u.withdrawals.find((w) => w && (String(w.id) === id || String(w.orderId) === id));
    if (!item) { sendAdminJson(request, response, 404, { success: false, msg: '提现记录不存在' }); return; }
    if (Number(item.status || 0) !== 1) { sendAdminJson(request, response, 409, { success: false, msg: '该提现申请已处理，请勿重复操作' }); return; }
    const amount = Number(item.amount || item.money || 0);
    if (!(amount > 0)) { sendAdminJson(request, response, 400, { success: false, msg: '提现金额异常' }); return; }
    const wallet = u.wallet || (u.wallet = { ...LOCAL_WALLET, uid });
    // Legacy pending records never froze funds: require cash balance and freeze it now before approving/rejecting.
    if (!item.fundsFrozen) {
      const cash = Number(wallet.money || 0);
      if (!Number.isFinite(cash) || cash + 1e-8 < amount) {
        sendAdminJson(request, response, 400, { success: false, msg: '用户可提现余额不足，无法处理' });
        return;
      }
      wallet.money = Math.max(0, Number((cash - amount).toFixed(2)));
      wallet.freezeAmount = Number((Number(wallet.freezeAmount || 0) + amount).toFixed(2));
      item.fundsFrozen = true;
    }
    const frozen = Number(wallet.freezeAmount || 0);
    if (frozen + 1e-8 < amount) { sendAdminJson(request, response, 409, { success: false, msg: '冻结金额不足，无法处理' }); return; }
    const now = new Date().toISOString();
    wallet.freezeAmount = Math.max(0, Number((frozen - amount).toFixed(2)));
    if (status === 2) {
      wallet.takeOut = Number(wallet.takeOut || 0) + amount;
    } else {
      wallet.money = Number((Number(wallet.money || 0) + amount).toFixed(2));
    }
    item.status = status;
    item.statusText = status === 2 ? '已完成' : '已拒绝';
    item.processedAt = now;
    item.processedBy = auth.user;
    if (!Array.isArray(u.transactions)) u.transactions = [];
    const tx = u.transactions.find((t) => t && t.type === 'withdraw' && String(t.orderId) === String(item.orderId || item.id));
    if (tx) tx.status = status === 2 ? 'completed' : 'rejected';
    if (status === 3) {
      u.transactions.unshift({ type: 'withdraw_refund', orderId: item.orderId || item.id, coins: 0, money: amount, status: 'completed', at: now });
      if (u.transactions.length > 200) u.transactions.length = 200;
    }
    adminRecordAudit('withdrawal.update', id, { uid, status, amount }, auth.user);
    saveAppState();
    sendAdminJson(request, response, 200, { success: true, msg: '提现状态已更新', data: { ...item, wallet } });
    return;
  }

  if (pathname === '/api/admin/redeem-code/save') {
    const code = String(payload.code || '').trim().toUpperCase();
    const type = String(payload.type || '').trim();
    if (!/^[A-Z0-9_-]{3,32}$/.test(code)) { sendAdminJson(request, response, 400, { success: false, msg: '兑换码需为 3-32 位大写字母/数字/下划线' }); return; }
    if (!['coins', 'integral', 'vip', 'drama_card'].includes(type)) { sendAdminJson(request, response, 400, { success: false, msg: '类型无效' }); return; }
    const codes = ensureRedeemCodes();
    const existing = codes[code] || {};
    const item = { ...existing, code, type };
    if (type === 'coins' || type === 'integral') {
      const amount = Math.max(1, Math.trunc(Number(payload.amount || 0)) || 0);
      if (!amount) { sendAdminJson(request, response, 400, { success: false, msg: '请填写有效数量' }); return; }
      item.amount = amount;
    } else {
      const days = Math.max(1, Math.trunc(Number(payload.days || 1)) || 1);
      item.days = days;
    }
    item.title = String(payload.title || existing.title || code).trim().slice(0, 64);
    item.desc = String(payload.desc || existing.desc || (type === 'coins' ? `兑换${item.amount}金币` : type === 'integral' ? `兑换${item.amount}积分` : type === 'vip' ? `兑换${item.days}天VIP` : `兑换${item.days}天短剧卡`)).slice(0, 128);
    item.updatedAt = new Date().toISOString();
    if (!item.createdAt) item.createdAt = item.updatedAt;
    if (payload.resetUsed) { delete item.usedBy; delete item.usedAt; }
    if (String(payload.status || '') === 'disabled') { item.disabled = true; } else { delete item.disabled; }
    codes[code] = item;
    adminRecordAudit('redeemCode.save', code, { type, amount: item.amount, days: item.days, resetUsed: Boolean(payload.resetUsed) }, auth.user);
    saveAppState();
    sendAdminJson(request, response, 200, { success: true, msg: '兑换码已保存', data: item });
    return;
  }

  if (pathname === '/api/admin/redeem-code/delete') {
    const code = String(payload.code || '').trim().toUpperCase();
    const codes = ensureRedeemCodes();
    if (!codes[code]) { sendAdminJson(request, response, 404, { success: false, msg: '兑换码不存在' }); return; }
    delete codes[code];
    adminRecordAudit('redeemCode.delete', code, {}, auth.user);
    saveAppState();
    sendAdminJson(request, response, 200, { success: true, msg: '兑换码已删除' });
    return;
  }

  sendAdminJson(request, response, 404, { success: false, msg: '后台接口不存在' });
}

function handleAdminRequest(request, response, pathname, searchParams) {
  if (pathname === '/admin' || pathname === '/admin/' || pathname === '/admin/index.html') {
    request.resume();
    try {
      const html = fs.readFileSync(path.join(__dirname, 'admin.html'));
      response.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'content-length': html.length,
        'cache-control': 'no-store',
        'x-frame-options': 'SAMEORIGIN',
        'x-content-type-options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : html);
    } catch {
      response.writeHead(503, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
      response.end('admin.html not found');
    }
    return true;
  }
  if (!pathname.startsWith('/api/admin/')) return false;
  handleAdminApi(request, response, pathname, searchParams).catch((error) => {
    console.error('[admin-error]', error && error.message ? error.message : error);
    try { sendAdminJson(request, response, 500, { success: false, msg: '后台服务异常' }); } catch {}
  });
  return true;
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

    if (pathname.startsWith('/api/app/')) console.log('[appreq]', Date.now(), request.method, pathname);

    if (handleAdminRequest(request, response, pathname, searchParams)) return;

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

    if (pathname.startsWith('/share/')) {
      const shareId = decodeURIComponent(pathname.slice('/share/'.length)).trim();
      let record = null;
      for (const u of Object.values(appState.users || {})) {
        if (!u || !Array.isArray(u.shareRecords)) continue;
        const found = u.shareRecords.find((r) => r && String(r.id) === shareId);
        if (found) { record = found; break; }
      }
      const esc = (v) => String(v || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const title = record && record.title ? esc(record.title) : '黄果短剧分享';
      const bodyText = record ? '打开黄果短剧 App 查看完整内容' : '分享内容已失效或不存在';
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head><body style="margin:0;padding:40px 24px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;text-align:center;color:#222"><h2>${title}</h2><p style="color:#666">${bodyText}</p></body></html>`);
      return;
    }

    if (pathname.startsWith('/mine/certificate/')) {
      const certCode = decodeURIComponent(pathname.slice('/mine/certificate/'.length)).trim();
      const valid = /^CERT\d+$/.test(certCode);
      const esc = (v) => String(v || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>证书验证</title></head><body style="margin:0;padding:40px 24px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;text-align:center;color:#222"><h2>${valid ? '证书信息' : '无效证书'}</h2><p style="color:#666">${valid ? '证书编号：' + esc(certCode) : '未找到对应证书信息'}</p></body></html>`);
      return;
    }

    if (pathname.startsWith('/media/uploads/')) {
      const fileName = pathname.slice('/media/uploads/'.length);
      if (/^[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp|gif|mp4|bin)$/i.test(fileName)) {
        try {
          const data = fs.readFileSync(path.join(socialUploadDir(), fileName));
          const ext = fileName.split('.').pop().toLowerCase();
          const types = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4' };
          response.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream', 'content-length': data.length, 'cache-control': 'public, max-age=3600', 'x-content-type-options': 'nosniff' });
          response.end(request.method === 'HEAD' ? undefined : data);
          return;
        } catch {}
      }
      sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
      return;
    }

    const payCallbackMatch = pathname.match(/^\/api\/pay\/callback\/([A-Za-z0-9_-]+)$/);
    if (payCallbackMatch) {
      if (request.method !== 'POST') {
        request.resume();
        sendJson(request, response, 405, { code: 4050, msg: 'method not allowed', data: null });
        return;
      }
      const callbackChannel = normalizePayChannelKey(payCallbackMatch[1]) || String(payCallbackMatch[1] || '').toLowerCase();
      const callbackChannelCfg = adminEnsureSettings().paymentChannels[callbackChannel] || null;
      const secret = String((callbackChannelCfg && callbackChannelCfg.callbackSecret) || process.env.HG_PAY_CALLBACK_SECRET || '');
      const signature = String(request.headers['x-pay-signature'] || request.headers['x-signature'] || '').trim().toLowerCase();
      if (!secret || !signature) {
        request.resume();
        sendJson(request, response, 403, { code: 4030, msg: 'callback signature required', data: null });
        return;
      }
      socialReadBodyText(request, 64 * 1024).then((raw) => {
        const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
        const a = Buffer.from(signature);
        const b = Buffer.from(expected);
        let okSign = false;
        try { okSign = a.length === b.length && crypto.timingSafeEqual(a, b); } catch { okSign = false; }
        if (!okSign) {
          sendJson(request, response, 401, { code: 4010, msg: 'invalid callback signature', data: null });
          return;
        }
        let payload;
        try { payload = JSON.parse(raw || '{}'); } catch { sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }); return; }
        const orderId = String(payload.orderId || payload.orderNo || payload.id || '');
        const status = String(payload.status || 'paid').toLowerCase();
        if (!orderId || !['paid', 'success', 'succeeded', '2', '1'].includes(status)) {
          sendJson(request, response, 400, { code: 4000, msg: 'invalid callback payload', data: null });
          return;
        }
        const paidAmount = payload.money !== undefined ? Number(payload.money) : (payload.amount !== undefined ? Number(payload.amount) : undefined);
        const settled = settlePendingOrder(orderId, {
          channel: callbackChannel,
          paidAmount: Number.isFinite(paidAmount) ? paidAmount : undefined,
          transactionId: payload.transactionId || payload.tradeNo || payload.trade_no || '',
        });
        if (!settled.ok) {
          sendJson(request, response, 400, { code: settled.code || 4000, msg: settled.msg || 'settle failed', data: null });
          return;
        }
        sendJson(request, response, 200, { code: 0, msg: 'success', data: { orderId, alreadyPaid: settled.alreadyPaid } });
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname.startsWith('/pay/mock/')) {
      const orderId = decodeURIComponent(pathname.slice('/pay/mock/'.length));
      const token = String(searchParams.get('t') || '');
      const found = findOrderById(orderId);
      if (!found) {
        sendJson(request, response, 404, { code: 4040, msg: '订单不存在', data: null });
        return;
      }
      const expected = String(found.order.mockToken || payMockToken(orderId));
      const a = Buffer.from(token);
      const b = Buffer.from(expected);
      let tokenOK = false;
      try { tokenOK = a.length === b.length && crypto.timingSafeEqual(a, b); } catch { tokenOK = false; }
      if (!tokenOK) {
        sendJson(request, response, 403, { code: 4030, msg: '支付链接校验失败', data: null });
        return;
      }
      // Signed mock callback: verify token, then settle idempotently before rendering success page.
      const settled = settlePendingOrder(orderId, { channel: normalizePayChannelKey(found.order.payChannel) || found.order.payChannel || 'mock', paidAmount: found.order.money });
      if (!settled.ok) {
        sendJson(request, response, 409, { code: settled.code || 4090, msg: settled.msg || '订单状态异常', data: null });
        return;
      }
      const type = String(found.order.type || '');
      const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>支付成功</title><style>body{font-family:-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f7f8fa}.card{background:#fff;border-radius:16px;padding:32px 24px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.08)}h1{font-size:22px;margin:0 0 12px;color:#111}p{color:#666;margin:0 0 18px}.id{font-size:12px;color:#aaa;word-break:break-all}</style></head><body><div class="card"><h1>支付成功</h1><p>${type === 'vip' ? '会员权益已开通，请返回 App 查看' : type === 'presale' ? '预售卡状态已更新，请返回 App 查看' : '金币已充值到账，请返回 App 查看余额'}</p><div class="id">订单号：${orderId.replace(/[^A-Za-z0-9_-]/g, '')}</div></div></body></html>`;
      const body = Buffer.from(html);
      response.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'content-length': body.length,
        'cache-control': 'no-store',
        'x-content-type-options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : body);
      return;
    }

    if (pathname.startsWith('/api/app/')) {
      if (!isPublicAppPath(pathname) && !isTicketMediaPath(pathname)) {
        const originalUidRaw = searchParams.get('uid') || '';
        const authUid = resolveAppAuthUid(request, searchParams);
        if (!authUid) {
          request.resume();
          sendJson(request, response, 401, { code: 4010, msg: '未登录或登录状态已失效', data: null });
          return;
        }
        request._authUid = authUid;
        request._origQueryUidRaw = originalUidRaw;
        searchParams.set('uid', String(authUid));
        if (!checkActionRate(`app:${authUid}`, 600, 60 * 1000)) {
          request.resume();
          sendJson(request, response, 429, { code: 4290, msg: '请求过于频繁，请稍后再试', data: null });
          return;
        }
      } else {
        const clientIp = adminClientIp(request);
        if (!checkActionRate(`public:${clientIp}`, 600, 60 * 1000)) {
          request.resume();
          sendJson(request, response, 429, { code: 4290, msg: '请求过于频繁，请稍后再试', data: null });
          return;
        }
      }
    }

    if (pathname.startsWith('/api/app/ads/')) {
      request.resume();
      if (pathname === '/api/app/ads/bootstrap') {
        sendJson(request, response, 200, encryptedResponse({ enabled: false }));
      } else if (pathname === '/api/app/ads/list') {
        sendJson(request, response, 200, encryptedResponse({ ads: [] }));
      } else {
        sendJson(request, response, 200, encryptedResponse({}));
      }
      return;
    }

    const keyMatch = pathname.match(/^\/api\/app\/vid\/key\/(sec|m3u8sec)$/);
    if (keyMatch) {
      if (!verifyPlaybackTicket(searchParams)) {
        sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
        return;
      }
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
      if (readOfficialToken() || officialAccountConfigured()) {
        fetchOfficialKeyWithRefresh(keyType)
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

    if (pathname === '/api/app/vid/m3u8sec' || pathname === '/api/app/vid/sec' || pathname === '/api/app/vid/lsjsec') {
      if (!verifyPlaybackTicket(searchParams)) {
        sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
        return;
      }
      const sendKeyBytes = (key) => {
        response.writeHead(200, {
          'content-type': 'application/octet-stream',
          'content-length': key.length,
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
        });
        response.end(request.method === 'HEAD' ? undefined : key);
      };
      if (pathname === '/api/app/vid/sec' || pathname === '/api/app/vid/lsjsec') {
        const keyType = pathname === '/api/app/vid/lsjsec' ? 'lsjsec' : 'sec';
        const cached = keyCache.get(keyType);
        if (cached && cached.expiresAt > Date.now()) {
          sendKeyBytes(cached.key);
          return;
        }
        if (readOfficialToken() || officialAccountConfigured()) {
          fetchOfficialKeyWithRefresh(keyType)
            .then((key) => {
              if (key.length !== 16) throw new Error('bad key');
              keyCache.set(keyType, { key, expiresAt: Date.now() + 5 * 60 * 1000 });
              sendKeyBytes(key);
            })
            .catch(() => {
              sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
            });
          return;
        }
        sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        return;
      }
      try {
        const key = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'key.bin'));
        if (key.length !== 16) throw new Error('bad key');
        sendKeyBytes(key);
      } catch {
        sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
      }
      return;
    }

    const segMatch = pathname.match(/^\/api\/app\/vid\/seg\/([A-Za-z0-9_-]+)\/(\d+)(?:\.ts)?$/);
    if (segMatch) {
      if (!verifyPlaybackTicket(searchParams)) {
        sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
        return;
      }
      const videoId = decodeURIComponent(segMatch[1]);
      const index = Number(segMatch[2]);
      const mode = searchParams.get('mode') || '';
      const segUid = Number(searchParams.get('uid') || 0);
      const segStartedAt = Date.now();
      resolveSegmentPlan(videoId, segUid)
        .then((plan) => {
          // Enforce the preview cap BEFORE fetching/decrypting any segment. Missing plan/count = deny.
          if (!plan || !Array.isArray(plan.urls) || !Number.isInteger(plan.previewCount) || plan.previewCount <= 0) {
            sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
            return null;
          }
          if (mode === 'preview' && index >= plan.previewCount) {
            sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
            return null;
          }
          if (index >= plan.urls.length) {
            sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
            return null;
          }
          return getDecryptedSegment(videoId, index, plan, segUid);
        })
        .then((data) => {
          if (!data) return;
          const range = request.headers.range;
          if (range && /^bytes=\d*-\d*$/.test(range)) {
            const [startText, endText] = range.slice(6).split('-');
            const start = startText === '' ? 0 : Number(startText);
            const end = Math.min(data.length - 1, endText === '' ? data.length - 1 : Number(endText));
            if (start <= end && start < data.length) {
              const slice = data.subarray(start, end + 1);
              response.writeHead(206, {
                'content-type': 'video/mp2t',
                'content-length': slice.length,
                'content-range': `bytes ${start}-${end}/${data.length}`,
                'accept-ranges': 'bytes',
                'cache-control': 'no-store',
                'x-content-type-options': 'nosniff',
              });
              response.end(request.method === 'HEAD' ? undefined : slice);
              console.log('[seg]', videoId, index, '206', slice.length, `${Date.now() - segStartedAt}ms`);
              return;
            }
          }
          response.writeHead(200, {
            'content-type': 'video/mp2t',
            'content-length': data.length,
            'accept-ranges': 'bytes',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          });
          response.end(request.method === 'HEAD' ? undefined : data);
          console.log('[seg]', videoId, index, '200', data.length, `${Date.now() - segStartedAt}ms`);
        })
        .catch((error) => {
          console.log('[seg]', videoId, index, 'ERR', error.message);
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        });
      return;
    }

    if (pathname === '/api/app/vid/info') {
      const videoID = searchParams.get('videoID');
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      if (!videoID) {
        sendJson(request, response, 400, { code: 4000, msg: '参数错误', data: null });
        return;
      }
      if (socialLocalPost(videoID)) {
        sendJson(request, response, 200, encryptedResponse(socialLocalPostVideo(socialLocalPost(videoID), uid)));
        return;
      }
      const localVideo = HOME_VIDEOS.find((item) => item && item.id === videoID);
      if (localVideo) {
        sendJson(request, response, 200, encryptedResponse(localVideo));
        return;
      }
      if (!videoID.startsWith('local-video') && readOfficialToken()) {
        fetchVideoInfo(videoID)
          .then((video) => {
            if (!video || !video.id) throw new Error('official video missing');
            sendJson(request, response, 200, encryptedResponse(withLocalPlayback(video, uid)));
            prefetchPlaylist(video.id, uid);
          })
          .catch(() => {
            sendJson(request, response, 404, { code: 4040, msg: '视频不存在或加载失败', data: null });
          });
        return;
      }
      sendJson(request, response, 404, { code: 4040, msg: '视频不存在或加载失败', data: null });
      return;
    }

    const playbackMatch = pathname.match(/^\/api\/app\/vid\/(?:h5\/)?m3u8\/v\/([A-Za-z0-9_-]+)(?:\.m3u8)?$/);
    if (playbackMatch) {
      const playbackStartedAt = Date.now();
      const videoId = decodeURIComponent(playbackMatch[1]);
      let uid = Number(request._authUid || resolveAppAuthUid(request, searchParams) || 0);
      if (!uid) {
        const candidateUid = Number(searchParams.get('uid') || 0);
        if (candidateUid && verifyPlaybackAccess(candidateUid, videoId, searchParams.get('pt') || '')) uid = candidateUid;
      }
      if (!uid) {
        sendJson(request, response, 403, { code: 4030, msg: 'forbidden', data: null });
        return;
      }
      getVideoPlaylistData(videoId, uid)
        .then(({ raw, info }) => {
          const startedAt = playbackStartedAt;
          let mode = 'preview';
          if (isVideoUnlocked(uid, videoId)) {
            mode = 'full';
          }
          const playlist = buildPlaylistForAccess(raw, info, videoId, uid, mode);
          const body = Buffer.from(playlist);
          response.writeHead(200, {
            'content-type': 'application/vnd.apple.mpegurl',
            'content-length': body.length,
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
            'x-hg-access-mode': mode,
          });
          response.end(request.method === 'HEAD' ? undefined : body);
          console.log('[m3u8]', videoId, mode, body.length, `${Date.now() - startedAt}ms`);
        })
        .catch(() => {
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        });
      return;
    }

    const isM3u8Path = pathname === '/api/app/vid/h5/m3u8' || pathname.startsWith('/api/app/vid/h5/m3u8/')
      || pathname === '/api/app/vid/m3u8' || pathname.startsWith('/api/app/vid/m3u8/');
    if (isM3u8Path) {
      const m3u8Prefix = pathname.startsWith('/api/app/vid/h5/m3u8') ? '/api/app/vid/h5/m3u8' : '/api/app/vid/m3u8';
      const localTestPath = pathname.startsWith(`${m3u8Prefix}/media/hls/`);
      if (!localTestPath && pathname !== m3u8Prefix) {
        const rest = pathname.slice(m3u8Prefix.length + 1);
        if (!/^[A-Za-z0-9._~/-]+\.m3u8$/.test(rest)) {
          sendJson(request, response, 404, { code: 4040, msg: '接口尚未实现', data: null });
          return;
        }
        const token = readOfficialToken();
        const qs = new URLSearchParams(searchParams);
        if (token) qs.set('token', token);
        qs.set('c', OFFICIAL_CDN_HOSTS[0]);
        officialFetch(`${m3u8Prefix}/${rest}?${qs.toString()}`, false)
          .then((raw) => {
            response.writeHead(200, {
              'content-type': 'application/vnd.apple.mpegurl',
              'content-length': raw.length,
              'cache-control': 'no-store',
              'x-content-type-options': 'nosniff',
            });
            response.end(request.method === 'HEAD' ? undefined : raw);
          })
          .catch(() => {
            sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
          });
        return;
      }
      let playlist;
      try {
        const raw = fs.readFileSync(path.join(__dirname, 'media', 'hls', 'full.m3u8'), 'utf8');
        const localUid = Number(request._authUid || searchParams.get('uid') || DEFAULT_UID);
        const localVid = 'local-test';
        const localTicket = signPlaybackTicket(localUid, localVid, 'preview');
        const localKeyUrl = `/api/app/vid/m3u8sec?uid=${encodeURIComponent(localUid)}&vid=${localVid}&mode=preview&ticket=${localTicket}`;
        playlist = raw.split(/\r?\n/).map((line) => {
          if (line.startsWith('#EXT-X-KEY:')) return line.replace(/URI="[^"]*"/, `URI="${localKeyUrl}"`);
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
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      if (readOfficialToken()) {
        const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : '';
        officialApiJson(`/api/app/modules/list/v2${query}`)
          .then((modules) => {
            const data = rewriteContentVideos(modules || JSON.parse(JSON.stringify(MODULES_LIST)), uid);
            socialRewritePayload(data, uid);
            sendJson(request, response, 200, encryptedResponse(data));
          })
          .catch(() => {
            const fallback = rewriteContentVideos(JSON.parse(JSON.stringify(MODULES_LIST)), uid);
            socialRewritePayload(fallback, uid);
            sendJson(request, response, 200, encryptedResponse(fallback));
          });
        return;
      }
      const fallback = rewriteContentVideos(JSON.parse(JSON.stringify(MODULES_LIST)), uid);
      socialRewritePayload(fallback, uid);
      sendJson(request, response, 200, encryptedResponse(fallback));
      return;
    }

    if (pathname === '/api/app/vid/user/count') {
      sendJson(request, response, 200, encryptedResponse({ isCan: true, watchCount: 1, totalWatchCount: 3 }));
      return;
    }

    if (pathname === '/api/app/video_gold_coin/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const state = getPresaleState(uid);
      const activityDetail = {
        startTime: PRESALE_START,
        endTime: PRESALE_END,
        balancePayment: Number(state.status || 0) >= 1,
        activityTime: PRESALE_START,
        advanceAmount: 2500,
        balanceAmount: 1000,
        status: Number(state.status || 0),
        totalCount: 1000,
      };
      const fallback = {
        activityDetail,
        list: [],
        vidList: [],
        videoList: [],
        hasNext: false,
        total: 0,
      };
      if (readOfficialToken()) {
        const forwardParams = new URLSearchParams(searchParams);
        forwardParams.delete('uid');
        if (!forwardParams.get('pageNumber')) forwardParams.set('pageNumber', forwardParams.get('pageNum') || '1');
        if (!forwardParams.get('pageSize')) forwardParams.set('pageSize', '20');
        officialApiJson('/api/app/video_gold_coin/list?' + forwardParams.toString())
          .then((data) => {
            if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.list)) throw new Error('empty list');
            const list = data.list.filter((item) => !(item && item.vidId && isBadPlaybackVideo(String(item.vidId)))).map((item) => {
              if (!item || typeof item !== 'object') return item;
              const vidId = String(item.vidId || '');
              if (!vidId) return item;
              const pb = withLocalPlayback({ ...item, id: vidId }, uid);
              return {
                ...item,
                sourceURL: pb.sourceURL,
                h265Url: pb.h265Url,
                previewURL: pb.previewURL,
                downloadUrl: pb.downloadUrl,
                h265DownloadUrl: pb.h265DownloadUrl,
                m3u8: pb.m3u8,
                m3u8Url: pb.m3u8Url,
                downloadAllow: pb.downloadAllow,
                freeTime: pb.freeTime,
                vidStatus: pb.vidStatus,
                watch: pb.watch,
              };
            });
            sendJson(request, response, 200, encryptedResponse({
              ...data,
              activityDetail,
              list,
              vidList: Array.isArray(data.vidList) ? data.vidList : list,
              videoList: Array.isArray(data.videoList) ? data.videoList : list,
            }));
          })
          .catch(() => sendJson(request, response, 200, encryptedResponse(fallback)));
        return;
      }
      sendJson(request, response, 200, encryptedResponse(fallback));
      return;
    }

    if (pathname === '/api/app/mine/announce/list') {
      if (readOfficialToken()) {
        const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : '';
        officialApiJson('/api/app/mine/announce/list' + query)
          .then((data) => sendJson(request, response, 200, encryptedResponse(Array.isArray(data) ? data : [])))
          .catch(() => sendJson(request, response, 200, encryptedResponse([])));
        return;
      }
      sendJson(request, response, 200, encryptedResponse([]));
      return;
    }

    if (pathname === '/api/app/content/update-markers') {
      const fallback = { homeLatestAt: new Date().toISOString(), modules: [] };
      if (readOfficialToken()) {
        const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : '';
        officialApiJson('/api/app/content/update-markers' + query)
          .then((data) => sendJson(request, response, 200, encryptedResponse(data && typeof data === 'object' && !Array.isArray(data) ? data : fallback)))
          .catch(() => sendJson(request, response, 200, encryptedResponse(fallback)));
        return;
      }
      sendJson(request, response, 200, encryptedResponse(fallback));
      return;
    }

    if (pathname === '/api/app/ping/checkMessageTip') {
      sendJson(request, response, 200, encryptedResponse({ newsTip: false }));
      return;
    }

    if (pathname === '/api/app/vid/home/new/list') {
      if (readOfficialToken()) {
        const pageUid = Number(searchParams.get('uid') || DEFAULT_UID);
        const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '30', 10) || 30));
        const pageNumber = Math.max(1, parseInt(searchParams.get('pageNumber') || '1', 10) || 1);
        const forwardParams = new URLSearchParams(searchParams);
        forwardParams.delete('uid');
        forwardParams.set('pageSize', String(pageSize));
        forwardParams.set('pageNumber', String(pageNumber));
        const query = forwardParams.toString();
        officialApiJson(`/api/app/vid/home/new/list${query ? `?${query}` : ''}`)
          .then((data) => {
            const videos = Array.isArray(data.videos) ? data.videos.filter((item) => item && item.id && !isBadPlaybackVideo(String(item.id))) : [];
            const payload = { ...(data && typeof data === 'object' && !Array.isArray(data) ? data : {}), videos, hasNext: Boolean(data && data.hasNext) };
            rewriteContentVideos(payload, pageUid);
            socialRewritePayload(payload, pageUid);
            sendJson(request, response, 200, encryptedResponse(payload));
            videos.slice(0, 2).forEach((item) => prefetchVideo(item.id, pageUid));
          })
          .catch(() => {
            sendJson(request, response, 200, encryptedResponse({ videos: HOME_VIDEOS, hasNext: false }));
          });
        return;
      }
      sendJson(request, response, 200, encryptedResponse({ videos: HOME_VIDEOS, hasNext: false }));
      return;
    }


    if (pathname === '/api/app/product/advanceStatus') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      sendEncrypted(request, response, buildPresaleAdvanceStatus(uid));
      return;
    }

    if (pathname === '/api/app/checkin/click') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        const checked = user.checkin.lastDate === localDateKey();
        sendJson(request, response, 200, encryptedResponse({
          message: checked ? '今日已经签到，请勿重复签到' : '签到可以领取奖励',
          checkin: { todayChecked: checked, continuouslyDays: Number(user.checkin.streak || 0), cumulativeDays: Number(user.checkin.total || 0), doubleReward: false },
          prizes: null, prizeVideo: '',
        }));
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        const today = localDateKey();
        if (user.checkin.lastDate === today) {
          sendJson(request, response, 200, encryptedResponse(getCheckinPayload(uid, true, user.checkin.streak, user.checkin.total, null)));
          return;
        }
        const yesterday = localYesterdayKey();
        user.checkin.streak = user.checkin.lastDate === yesterday ? Number(user.checkin.streak || 0) + 1 : 1;
        user.checkin.total = Number(user.checkin.total || 0) + 1;
        user.checkin.lastDate = today;
        if (!user.checkin.dates.includes(today)) user.checkin.dates.push(today);
        const prize = applyCheckinReward(uid, user.checkin.streak);
        console.log('[checkin]', uid, today, user.checkin.streak, prize.prizeType, prize.prizeCount);
        sendJson(request, response, 200, encryptedResponse(getCheckinPayload(uid, false, user.checkin.streak, user.checkin.total, [prize])));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname.startsWith('/api/app/checkin/') && pathname !== '/api/app/checkin/claim_vip') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = ensureGrowthState(uid);
      const checked = user.checkin.lastDate === localDateKey();
      sendJson(request, response, 200, encryptedResponse({
        message: checked ? '今日已经签到' : '今日尚未签到',
        checkin: { todayChecked: checked, continuouslyDays: Number(user.checkin.streak || 0), cumulativeDays: Number(user.checkin.total || 0), doubleReward: false },
        prizes: null, prizeVideo: '',
      }));
      return;
    }

    if (pathname === '/api/app/checkin/claim_vip') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        request.resume();
        sendEncrypted(request, response, {});
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        if (!isVipActive(uid)) {
          sendJson(request, response, 200, growthError(4009, '无效请求', '需要开通VIP'));
          return;
        }
        const today = localDateKey();
        if (user.checkin.vipClaimDate === today) {
          sendJson(request, response, 200, encryptedResponse({ message: '今日已补领', checkin: { todayChecked: user.checkin.lastDate === today, continuouslyDays: Number(user.checkin.streak || 0), cumulativeDays: Number(user.checkin.total || 0), doubleReward: false }, prizes: [] }));
          return;
        }
        user.checkin.vipClaimDate = today;
        const prize = applyCheckinReward(uid, user.checkin.streak || 1);
        saveAppState();
        console.log('[claim-vip]', uid, today);
        sendJson(request, response, 200, encryptedResponse({ message: '补领成功', checkin: { todayChecked: user.checkin.lastDate === today, continuouslyDays: Number(user.checkin.streak || 0), cumulativeDays: Number(user.checkin.total || 0), doubleReward: false }, prizes: [prize], prizeVideo: '' }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/task/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      sendJson(request, response, 200, encryptedResponse(getGrowthTaskList(uid)));
      return;
    }

    if (pathname === '/api/app/task/do') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const taskId = String((body && (body.taskID || body.taskId || body.id)) || '');
        const foundDaily = LOCAL_DAILY_TASKS.find((t) => t.id === taskId);
        const foundOnce = LOCAL_ONCE_TASKS.find((t) => t.id === taskId);
        if (!taskId || (!foundDaily && !foundOnce)) {
          sendJson(request, response, 200, growthError(4009, '无效请求', '非法请求'));
          return;
        }
        const user = ensureGrowthState(uid);
        resetDailyTasks(user, localDateKey());
        if (CLIENT_COMPLETABLE_TASK_IDS.has(taskId)) {
          const scope = foundDaily ? 'daily' : 'once';
          const map = scope === 'daily' ? user.taskState.daily : user.taskState.once;
          if (Number(map[taskId] || 0) === 0) {
            map[taskId] = 1;
            saveAppState();
          }
          console.log('[task-do]', uid, taskId, 'completed');
          sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '任务已完成', taskID: taskId, taskId }));
          return;
        }
        // Client-reported tasks without a server-side event keep requiring the real action.
        console.log('[task-do-denied]', uid, taskId);
        sendJson(request, response, 200, growthError(4009, '任务需完成对应操作后领取', '请完成对应行为后重试'));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/task/receive') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        const today = localDateKey();
        resetDailyTasks(user, today);
        const taskId = String((body && (body.taskID || body.taskId || body.id)) || '');
        const foundDaily = LOCAL_DAILY_TASKS.find((t) => t.id === taskId);
        const foundOnce = LOCAL_ONCE_TASKS.find((t) => t.id === taskId);
        const task = foundDaily || foundOnce;
        if (!task) {
          sendJson(request, response, 200, growthError(4009, '无效请求', '非法请求'));
          return;
        }
        const scope = foundDaily ? 'daily' : 'once';
        const map = scope === 'daily' ? user.taskState.daily : user.taskState.once;
        const status = Number(map[taskId] || 0);
        if (status === 2) {
          sendJson(request, response, 200, growthError(4009, '已领取', '请勿重复领取'));
          return;
        }
        if (status !== 1) {
          if (!CLIENT_COMPLETABLE_TASK_IDS.has(taskId)) {
            sendJson(request, response, 200, growthError(4009, '无效请求', '非法请求'));
            return;
          }
          map[taskId] = 1;
        }
        const points = growthTaskPoints(task.title);
        grantIntegral(uid, points, task.title);
        map[taskId] = 2;
        saveAppState();
        console.log('[task-receive]', uid, taskId, points);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 2, msg: '领取成功', integral: Number(user.wallet.integral || 0), points }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/integral/list') {
      sendJson(request, response, 200, encryptedResponse(LOCAL_INTEGRAL_PRODUCTS));
      return;
    }

    if (pathname === '/api/app/integral/record/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = ensureGrowthState(uid);
      const list = user.integralRecords;
      sendJson(request, response, 200, encryptedResponse({ data: list, list, total: list.length, hasNext: false }));
      return;
    }

    if (pathname === '/api/app/integral/exchangeIntegral') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        const productId = String((body && (body.id || body.productID || body.productId)) || '');
        const product = LOCAL_INTEGRAL_PRODUCTS.find((p) => p.id === productId);
        if (!product) {
          sendJson(request, response, 200, growthError(4001, '参数错误'));
          return;
        }
        const price = Number(product.price || 0);
        if (Number(user.wallet.integral || 0) < price) {
          sendJson(request, response, 200, growthError(8017, '用户积分不足'));
          return;
        }
        user.wallet.integral = Number(user.wallet.integral || 0) - price;
        if (Number(product.type) === 1) {
          grantVipDays(uid, product.duration, product.name);
          completeGrowthTask(uid, (task) => task.title.includes('VIP'));
        } else if (Number(product.type) === 4) {
          user.watchCoupons = Number(user.watchCoupons || 0) + 1;
        } else {
          user.integralItems[product.id] = Number(user.integralItems[product.id] || 0) + 1;
        }
        const record = addIntegralRecord(uid, { type: 'exchange', title: product.name, name: product.name, content: `兑换${product.name}`, integral: -price, amount: price, price, kind: product.type, productId: product.id });
        saveAppState();
        console.log('[integral-exchange]', uid, productId, price);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '兑换成功', integral: Number(user.wallet.integral || 0), product, record }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/code/exchange') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = ensureGrowthState(uid);
        const codes = ensureRedeemCodes();
        const code = String((body && (body.code || body.exchangeCode || body.cdkey)) || '').trim();
        if (!code) {
          sendJson(request, response, 200, growthError(4001, '参数错误'));
          return;
        }
        const item = codes[code] || codes[code.toUpperCase()];
        if (!item || item.disabled || item.usedBy || (item.expireAt && Date.parse(item.expireAt) < Date.now())) {
          sendJson(request, response, 200, growthError(22001, '兑换失败'));
          return;
        }
        if (item.type === 'coins') grantCoinsLocal(uid, Number(item.amount || 0), item.title || '兑换码金币');
        else if (item.type === 'integral') grantIntegral(uid, Number(item.amount || 0), item.title || '兑换码积分');
        else if (item.type === 'vip' || item.type === 'drama_card') {
          grantVipDays(uid, Number(item.days || 1), item.type === 'drama_card' ? '短剧卡' : (item.title || 'VIP体验卡'));
          completeGrowthTask(uid, (task) => task.title.includes('VIP'));
        }
        const now = new Date().toISOString();
        item.usedBy = Number(uid);
        item.usedAt = now;
        const record = {
          id: `ex${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
          code: item.code || code.toUpperCase(),
          title: item.title || '兑换码奖励',
          name: item.title || '兑换码奖励',
          desc: item.desc || '',
          type: item.type,
          amount: item.amount || 0,
          days: item.days || 0,
          status: 1,
          createdAt: now,
          time: now,
          usedAt: now,
        };
        user.exchangeRecords.unshift(record);
        if (user.exchangeRecords.length > 200) user.exchangeRecords.length = 200;
        saveAppState();
        console.log('[code-exchange]', uid, record.code, item.type, item.amount || item.days || 0);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '兑换成功', message: '兑换成功', record, ...record }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/code/userRecord') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = ensureGrowthState(uid);
      const list = user.exchangeRecords;
      sendJson(request, response, 200, encryptedResponse({ data: list, list, total: list.length, hasNext: false }));
      return;
    }

    if (pathname === '/api/app/mine/info' || pathname === '/api/app/mine/updateUserInfo' || pathname === '/api/app/mine/userInfo') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      if (request.method === 'GET' || request.method === 'HEAD') {
        sendEncrypted(request, response, buildLoginProfile({ uid }, request));
        return;
      }
      readJsonBody(request).then((body) => {
        const result = applyUserProfile(uid, body || {});
        if (!result.ok) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: result.msg }));
          return;
        }
        console.log('[profile-update]', uid, JSON.stringify(result.profile));
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '更新成功', ...result.profile, userInfo: buildLoginProfile({ uid }, request) }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/mine/wallet') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      sendEncrypted(request, response, syncDownloadWallet(uid));
      return;
    }

    if (pathname === '/api/app/mine/currencys') {
      sendEncrypted(request, response, { daichong: LOCAL_DAICHONG, list: RECHARGE_PACKAGES });
      return;
    }

    if (pathname === '/api/app/mine/recharge' || pathname === '/api/app/mine/topay') {
      readJsonBody(request).then((body) => {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const bodyProductId = findProductIdInBody(body);
        const vipProduct = bodyProductId ? findVipProduct(bodyProductId) : null;
        console.log('[topay]', pathname, uid, JSON.stringify(body).slice(0, 320));
        if (vipProduct) {
          const isPresale = Number(vipProduct.productType) === 21 || vipProduct.productID === PRESALE_PRODUCT_ID;
          if (isPresale) {
            const order = createPendingOrder(uid, {
              payChannel: choosePayChannelKey(body),
              type: 'presale',
              productId: vipProduct.productID,
              productName: vipProduct.productName || vipProduct.newName || '预售卡',
              packageName: vipProduct.productName || vipProduct.newName || '预售卡',
              money: Number(vipProduct.discountedPrice || vipProduct.price || 0),
              amount: Number(vipProduct.discountedPrice || vipProduct.price || 0),
            });
            const payUrl = orderPayUrl(order);
            console.log('[presale-topay]', uid, 'pending', vipProduct.productID, order.orderId);
            sendJson(request, response, 200, encryptedResponse({
              hasPaid: false, unlocked: false, success: true, status: 0, payStatus: 0,
              mode: 'url', payType: 'online_pay', orderId: order.orderId, orderNo: order.orderId,
              payUrl, url: payUrl, qrCode: '', qrcode: '',
              advanceStatus: buildPresaleAdvanceStatus(uid), order, wallet: getUser(uid).wallet,
            }));
            return;
          }
          const order = createPendingOrder(uid, {
              payChannel: choosePayChannelKey(body),
            type: 'vip',
            productId: vipProduct.productID,
            productName: vipProduct.productName || vipProduct.newName || 'VIP会员',
            packageName: vipProduct.productName || vipProduct.newName || 'VIP会员',
            money: Number(vipProduct.discountedPrice || vipProduct.price || 0),
            amount: Number(vipProduct.discountedPrice || vipProduct.price || vipProduct.vipLevel || 0),
          });
          const payUrl = orderPayUrl(order);
          const vip = getVipState(uid);
          const profile = buildLoginProfile({ uid }, request);
          console.log('[vip-topay]', uid, vipProduct.productID, 'pending', order.orderId);
          sendJson(request, response, 200, encryptedResponse({
            hasPaid: false, unlocked: false, success: true, status: 0, payStatus: 0,
            mode: 'url', payType: 'online_pay', orderId: order.orderId, orderNo: order.orderId,
            payUrl, url: payUrl, qrCode: '', qrcode: '',
            isVip: isVipActive(uid), vipLevel: isVipActive(uid) ? Number(vip.level || 1) : 0, vipName: isVipActive(uid) ? vip.name : '',
            vipExpireDate: isVipActive(uid) ? new Date(vip.expireAt).toISOString() : '1970-01-01T08:00:00+08:00', vip,
            userInfo: profile, wallet: getUser(uid).wallet, order,
          }));
          return;
        }
        const pkg = findRechargePackage(body);
        if (!pkg) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '商品不存在', data: null }));
          return;
        }
        const coins = Number(pkg.amount || 0) + Number(pkg.giveGold || 0) + Number(pkg.giveFruitCoin || 0);
        const order = createPendingOrder(uid, {
              payChannel: choosePayChannelKey(body),
          type: 'recharge',
          packageId: pkg.id,
          packageName: pkg.typeName,
          title: pkg.typeName,
          coins,
          amount: coins,
          money: Number(pkg.money || 0),
        });
        const payUrl = orderPayUrl(order);
        if (pathname === '/api/app/mine/recharge') {
          sendJson(request, response, 200, encryptedResponse({
            order, wallet: getUser(uid).wallet, mode: 'url', payType: 'online_pay', payUrl, url: payUrl,
            hasPaid: false, unlocked: false, status: 0, payStatus: 0,
          }));
          return;
        }
        sendJson(request, response, 200, encryptedResponse({
          orderId: order.orderId, orderNo: order.orderId, payUrl, url: payUrl, qrcode: '', payStatus: 0, status: 0,
          mode: 'url', payType: 'online_pay',
          amount: order.coins, coins: order.coins, money: order.money, packageId: pkg.id,
          order, wallet: getUser(uid).wallet, hasPaid: false, unlocked: false, success: true,
        }));
      }).catch(() => {
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (pathname === '/api/app/vid/play/consume' || pathname === '/api/app/mine/privilege/consume') {
      readJsonBody(request).then((body) => {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const isPresalePrivilege = pathname === '/api/app/mine/privilege/consume' && body && typeof body === 'object'
          && (Number(body.privilegeType) === 400 || Object.prototype.hasOwnProperty.call(body, 'isPreVideo'));
        if (isPresalePrivilege) {
          const ok = isPresaleOpened(uid);
          console.log('[presale-consume]', uid, ok, JSON.stringify(body).slice(0, 200));
          sendJson(request, response, 200, encryptedResponse({
            hasPaid: ok, unlocked: ok, success: ok, status: ok ? 1 : 0, payStatus: ok ? 1 : 0,
            vidStatus: { hasPaid: ok }, wallet: getUser(uid).wallet,
          }));
          return;
        }
        const videoId = findVideoId(body);
        let ok = false;
        if (videoId) {
          const cached = playbackCache.get(videoId);
          ok = spendCoinsForVideo(uid, videoId, cached && cached.info ? cached.info : {});
        }
        sendJson(request, response, 200, encryptedResponse({
          hasPaid: ok, unlocked: ok, vidStatus: { hasPaid: ok }, wallet: getUser(uid).wallet,
        }));
      }).catch(() => {
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (pathname === '/api/app/comment/list' || pathname === '/api/app/comment/info') {
      const handleCommentRead = (params) => {
        const uid = Number(params.uid || searchParams.get('uid') || DEFAULT_UID);
        const contentId = String(params.contentID || params.contentId || params.videoID || params.videoId || params.postID || params.postId || params.id || '');
        const fstID = String(params.fstID || params.quoteID || params.quoteId || params.parentID || params.parentId || '');
        if (pathname === '/api/app/comment/info') {
          const found = (appState.socialComments || []).find((c) => c && (String(c.id) === fstID || (contentId && String(c.id) === contentId)));
          if (!found) {
            const admin = Object.values(appState.users || {}).reduce((acc, u) => acc + (u && u.profile && u.profile.name ? 1 : 0), 0);
            sendEncrypted(request, response, { list: [], hasNext: false, total: 0, count: 0 });
            return;
          }
          const view = socialCommentView(found, uid);
          sendEncrypted(request, response, { ...view, comment: view, list: view.replyList || [] });
          return;
        }
        const list = socialListComments(contentId, fstID, uid);
        sendEncrypted(request, response, { list, hasNext: false, total: list.length, count: list.length });
      };
      if (request.method === 'GET' || request.method === 'HEAD') {
        handleCommentRead(Object.fromEntries(searchParams.entries()));
      } else {
        readJsonBody(request).then((body) => handleCommentRead(body || {})).catch(() => sendEncrypted(request, response, { list: [], hasNext: false, total: 0, count: 0 }));
      }
      return;
    }

    if (pathname === '/api/app/comment/send') {
      readJsonBody(request).then(async (body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const hasText = Boolean(body && (body.content || body.text || body.comment || body.message || body.msg));
        if (!hasText && mediaShelfHasId(body || {})) {
          if (body && body.likeType !== undefined && body.likeType !== null) {
            const removed = mediaShelfDelete(uid, body || {});
            sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, removed }));
            return;
          }
          const record = await mediaShelfAdd(uid, body || {});
          sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, id: record.id, media: record, data: record }));
          return;
        }
        if (!checkActionRate(`comment:${uid}`, 30, 60 * 1000)) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '操作过于频繁，请稍后再试' }));
          return;
        }
        const item = socialRecordComment(uid, body || {});
        if (!item) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '评论内容不能为空' }));
          return;
        }
        console.log('[comment-send]', uid, item.contentId, item.id);
        sendJson(request, response, 200, encryptedResponse({ ...socialCommentView(item, uid), success: true, status: 1 }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/thumbsUp' || pathname === '/api/app/thumbsDown') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = socialUser(uid);
        const ids = socialBodyIds(body || {});
        if (!ids.length) {
          const fallbackId = String(searchParams.get('id') || searchParams.get('videoID') || searchParams.get('contentID') || '');
          if (fallbackId) ids.push(fallbackId);
        }
        const on = pathname === '/api/app/thumbsUp';
        if (!user.commentLikes || typeof user.commentLikes !== 'object' || Array.isArray(user.commentLikes)) user.commentLikes = {};
        for (const id of ids) {
          if (isCommentLikeId(id)) {
            if (user.likes && user.likes[id] !== undefined) delete user.likes[id];
            if (on) user.commentLikes[id] = new Date().toISOString();
            else delete user.commentLikes[id];
          } else {
            if (on) user.likes[id] = new Date().toISOString();
            else delete user.likes[id];
          }
        }
        if (ids.length) saveAppState();
        sendJson(request, response, 200, encryptedResponse({ success: true, status: on ? 1 : 0, isLike: on, hasLiked: on, ids }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/mine/collect/infoList' || pathname === '/api/app/mine/like') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = socialUser(uid);
      if (pathname === '/api/app/mine/like') {
        if (!user.commentLikes || typeof user.commentLikes !== 'object' || Array.isArray(user.commentLikes)) user.commentLikes = {};
        let migrated = false;
        for (const id of Object.keys(user.likes || {})) {
          if (isCommentLikeId(id)) {
            if (user.commentLikes[id] === undefined) user.commentLikes[id] = user.likes[id];
            delete user.likes[id];
            migrated = true;
          }
        }
        if (migrated) {
          console.log('[like-migrate-comment]', uid, Object.keys(user.commentLikes).length);
          saveAppState();
        }
      }
      const source = pathname === '/api/app/mine/collect/infoList' ? user.collects : user.likes;
      const ids = Object.keys(source || {}).slice(0, 200);
      Promise.all(ids.map((id) => socialResolveVideoForList(id, uid))).then((items) => {
        const list = items.filter(Boolean);
        sendJson(request, response, 200, encryptedResponse({ list, hasNext: false, total: list.length }));
      }).catch(() => {
        const list = ids.map((id) => socialResolveVideo(id, uid)).filter(Boolean);
        sendJson(request, response, 200, encryptedResponse({ list, hasNext: false, total: list.length }));
      });
      return;
    }

    if (pathname === '/api/app/mine/publish') {
      const uid = Number((searchParams.get('uid') || DEFAULT_UID));
      if (request.method === 'GET' || request.method === 'HEAD') {
        const list = (appState.socialPosts || []).filter((p) => p && String(p.uid) === String(uid)).map((p) => socialLocalPostVideo(p, uid));
        sendEncrypted(request, response, { list, hasNext: false, total: list.length });
        return;
      }
      socialReadBodyText(request).then((raw) => {
        if (!checkActionRate(`post:${uid}`, 5, 60 * 1000)) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '操作过于频繁，请稍后再试' }));
          return;
        }
        let body;
        try { body = JSON.parse(raw || '{}'); } catch { body = socialParseMultipart(raw, request.headers['content-type']); }
        const post = socialLocalPostCreate(uid, body || {});
        console.log('[post-publish]', uid, post.id, post.title);
        sendJson(request, response, 200, encryptedResponse({ ...socialLocalPostVideo(post, uid), success: true, status: 1, id: post.id }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/mine/collect') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = socialUser(uid);
        const ids = Object.keys(user.collects || {}).slice(0, 200);
        Promise.all(ids.map((id) => socialResolveVideoForList(id, uid))).then((items) => {
          const list = items.filter(Boolean);
          sendJson(request, response, 200, encryptedResponse({ list, hasNext: false, total: list.length }));
        }).catch(() => {
          const list = ids.map((id) => socialResolveVideo(id, uid)).filter(Boolean);
          sendJson(request, response, 200, encryptedResponse({ list, hasNext: false, total: list.length }));
        });
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = socialUser(uid);
        const id = socialBodyId(body || {}) || String(searchParams.get('id') || '');
        if (!id) { sendEncrypted(request, response, { success: false, status: 0 }); return; }
        let on = !Boolean(user.collects[id]);
        const explicit = body && (body.isCollect ?? body.collect ?? body.collected ?? body.status);
        if (explicit === false || explicit === 0 || explicit === '0' || explicit === 'false') on = false;
        else if (explicit === true || explicit === 1 || explicit === '1' || explicit === 'true') on = true;
        if (on) user.collects[id] = new Date().toISOString(); else delete user.collects[id];
        saveAppState();
        console.log('[collect]', uid, id, on);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: on ? 1 : 0, isCollect: on, collected: on, hasCollected: on }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/mine/follow' || pathname === '/api/app/follow/list') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = socialUser(uid);
        const list = Object.keys(user.follows || {}).map((id) => socialUserView(id, uid));
        sendEncrypted(request, response, { list, hasNext: false, total: list.length });
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = socialUser(uid);
        const target = String((body && (body.followUID || body.followUid || body.targetUID || body.targetUid || body.userID || body.userId || body.targetID || body.targetId)) || '');
        if (!target) { sendEncrypted(request, response, { success: false, status: 0 }); return; }
        let on = !Boolean(user.follows[target]);
        const explicit = body && (body.isFollow ?? body.follow ?? body.hasFollowed ?? body.status);
        if (explicit === false || explicit === 0 || explicit === '0' || explicit === 'false') on = false;
        else if (explicit === true || explicit === 1 || explicit === '1' || explicit === 'true') on = true;
        if (String(target) === String(uid)) on = false;
        if (on) user.follows[target] = new Date().toISOString(); else delete user.follows[target];
        saveAppState();
        console.log('[follow]', uid, target, on);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: on ? 1 : 0, isFollow: on, hasFollowed: on, followUID: target }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/follow/dynamics/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = socialUser(uid);
      const posts = (appState.socialPosts || []).filter((p) => p && (user.follows[String(p.uid)] || String(p.uid) === String(uid))).map((p) => socialLocalPostVideo(p, uid));
      sendEncrypted(request, response, { list: posts, vInfos: posts, hasNext: false, totalPages: posts.length ? 1 : 0 });
      return;
    }

    if (pathname === '/api/app/vid/uploadStatic') {
      socialReadBodyBuffer(request).then((raw) => {
        const saved = socialSaveUpload(raw, request.headers['content-type'], request._authUid || Number(searchParams.get('uid') || 0));
        console.log('[upload-static]', saved.name, saved.size);
        sendJson(request, response, 200, encryptedResponse({ coverImg: saved.url, url: saved.url, path: saved.url, coverThumb: saved.url }));
      }).catch((err) => {
        console.log('[upload-static-err]', err && err.message);
        sendJson(request, response, 200, encryptedResponse({ coverImg: '', url: '', path: '' }));
      });
      return;
    }

    if (pathname === '/api/app/vid/submit') {
      socialReadBodyText(request).then((raw) => {
        const uid = Number(request._authUid || searchParams.get('uid') || DEFAULT_UID);
        if (!checkActionRate(`post:${uid}`, 5, 60 * 1000)) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '操作过于频繁，请稍后再试' }));
          return;
        }
        let body;
        try { body = JSON.parse(raw || '{}'); } catch { body = socialParseMultipart(raw, request.headers['content-type']); }
        const post = socialLocalPostCreate(uid, body || {});
        console.log('[vid-submit]', uid, post.id, post.title);
        sendJson(request, response, 200, encryptedResponse({ ...socialLocalPostVideo(post, uid), success: true, status: 1, id: post.id }));
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/vid/community/recommend') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const localVideos = (appState.socialPosts || []).map((p) => socialLocalPostVideo(p, uid));
      if (readOfficialToken()) {
        const forwardParams = new URLSearchParams(searchParams);
        forwardParams.delete('uid');
        const query = forwardParams.toString() ? `?${forwardParams.toString()}` : '';
        officialApiJson(`${pathname}${query}`, { requireSuccess: true })
          .then((data) => {
            const sourceList = Array.isArray(data && data.list) ? data.list : (Array.isArray(data && data.videos) ? data.videos : (Array.isArray(data && data.vInfos) ? data.vInfos : []));
            const official = sourceList.filter((v) => v && v.id).map((v) => socialApplyVideo(rewriteContentVideos(v, uid), uid));
            const list = [...localVideos, ...official];
            sendJson(request, response, 200, encryptedResponse({ ...(data && typeof data === 'object' && !Array.isArray(data) ? data : {}), list, videos: list, vInfos: list, hasNext: Boolean(data && data.hasNext), total: list.length }));
          })
          .catch((error) => {
            console.warn('[community] official recommend unavailable:', error && error.message ? error.message : String(error));
            sendJson(request, response, 200, encryptedResponse({ list: localVideos, videos: localVideos, vInfos: localVideos, hasNext: false, total: localVideos.length }));
          });
        return;
      }
      sendJson(request, response, 200, encryptedResponse({ list: localVideos, videos: localVideos, vInfos: localVideos, hasNext: false, total: localVideos.length }));
      return;
    }

    if (pathname === '/api/app/mine/transaction') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      sendEncrypted(request, response, { list: user.transactions, hasNext: false });
      return;
    }

    if (pathname === '/api/app/analytics/events') {
      request.resume();
      sendJson(request, response, 200, encryptedResponse({}));
      return;
    }

    if (pathname === '/api/app/notification/captcha') {
      request.resume();
      sendJson(request, response, 200, encryptedResponse({ success: true, status: 1 }));
      return;
    }

    if (pathname === '/api/app/friend/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const viewer = getUser(uid);
      const ids = new Set();
      Object.keys(viewer.follows || {}).forEach((id) => ids.add(String(id)));
      for (const u of Object.values(appState.users || {})) {
        if (!u) continue;
        if (String(u.invitedBy || '') === String(ensureMyInviteCode(viewer))) ids.add(String(u.uid));
        if (u.follows && u.follows[String(uid)]) ids.add(String(u.uid));
      }
      const list = [];
      for (const id of ids) {
        const target = Number(id);
        if (!Number.isFinite(target) || target === Number(uid)) continue;
        const p = getUserProfile(target);
        list.push({
          friendId: target, friendID: target, uid: target, userID: target,
          name: p.name || `用户${target}`, nickname: p.name || `用户${target}`,
          portrait: p.portrait || '', avatar: p.portrait || '',
          remark: '', status: 1, online: false,
        });
      }
      sendEncrypted(request, response, { list, hasNext: false, total: list.length });
      return;
    }

    if (pathname === '/api/app/sts/upload/config') {
      const uploadUrl = `${LOCAL_PUBLIC_BASE}/api/app/vid/uploadStatic`;
      const config = {
        endpoint: LOCAL_PUBLIC_BASE, bucket: 'local', region: 'local',
        uploadUrl, uploadURL: uploadUrl, url: uploadUrl,
        host: LOCAL_PUBLIC_BASE, cdn: LOCAL_PUBLIC_BASE,
        accessKeyId: '', accessKeySecret: '', securityToken: '',
        expiration: new Date(Date.now() + 3600 * 1000).toISOString(),
        maxSize: 20 * 1024 * 1024, provider: 'local',
      };
      sendEncrypted(request, response, { ...config, uploadConfig: config });
      return;
    }

    if (pathname === '/api/app/payment/guide/impression') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        if (!Array.isArray(user.paymentGuideImpressions)) user.paymentGuideImpressions = [];
        user.paymentGuideImpressions.unshift({ at: new Date().toISOString(), body: body || {} });
        if (user.paymentGuideImpressions.length > 200) user.paymentGuideImpressions.length = 200;
        saveAppState();
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1 }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: true, status: 1 })));
      return;
    }

    if (pathname === '/api/app/payment/guide') {
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      const query = forwardParams.toString() ? `?${forwardParams.toString()}` : '';
      const token = readOfficialToken();
      if (!token) {
        sendEncrypted(request, response, { show: false, enabled: false, segment: '', scenes: {} });
        return;
      }
      officialApiJson(`${pathname}${query}`)
        .then((data) => {
          if (data && typeof data === 'object' && !Array.isArray(data)) sendEncrypted(request, response, data);
          else sendEncrypted(request, response, { show: false, enabled: false, segment: '', scenes: {} });
        })
        .catch(() => sendEncrypted(request, response, { show: false, enabled: false, segment: '', scenes: {} }));
      return;
    }

    if (pathname === '/api/app/mine/mobileBind') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      readJsonBody(request).then((body) => {
        const b = body || {};
        const mobile = String(b.mobile || b.phone || b.mobilePhone || b.tel || '').trim().replace(/^\+?86/, '');
        if (!/^1[3-9]\d{9}$/.test(mobile)) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '请输入正确的手机号' }));
          return;
        }
        const result = applyUserProfile(uid, { mobile });
        completeGrowthTask(uid, (task) => task.title.includes('绑定手机'));
        console.log('[mobile-bind]', uid, result.profile.mobile);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '绑定成功', mobile: getUserProfile(uid).mobile }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '手机号绑定失败' })));
      return;
    }

    if (pathname === '/api/app/mine/inviteBind') {
      const queryUid = Number(searchParams.get('uid') || 0);
      readJsonBody(request).then((body) => {
        const uid = queryUid || Number((body && body.uid) || 0) || DEFAULT_UID;
        const inviteCode = String((body && (body.inviteCode || body.code || body.inviterCode || body.inviteCodeStr)) || '').trim();
        const user = ensureGrowthState(uid);
        if (!inviteCode) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '请输入邀请码' }));
          return;
        }
        if (user.invitedBy) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '已绑定过邀请人' }));
          return;
        }
        const myCode = ensureMyInviteCode(user);
        if (inviteCode.toUpperCase() === myCode.toUpperCase() || String(uid) === inviteCode) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '不能填写自己的邀请码' }));
          return;
        }
        const inviter = findInviteUserByCode(inviteCode);
        if (!inviter) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '邀请码不存在或无效' }));
          return;
        }
        const inviterUid = Number(inviter.uid);
        const normalized = ensureMyInviteCode(inviter);
        user.invitedBy = normalized;
        user.inviterCode = normalized;
        user.inviteCode = normalized;
        user.invitedAt = new Date().toISOString();
        if (inviterUid) {
          const inviterUser = getUser(inviterUid);
          if (!Array.isArray(inviterUser.inviteRecords)) inviterUser.inviteRecords = [];
          inviterUser.inviteRecords.unshift({ uid, at: user.invitedAt });
          if (inviterUser.inviteRecords.length > 500) inviterUser.inviteRecords.length = 500;
        }
        if (inviterUid) completeGrowthTask(inviterUid, (task) => task.title.includes('邀请'));
        saveAppState();
        console.log('[invite-bind]', uid, normalized, inviterUid);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '绑定成功', inviteCode: normalized, inviterUid }));
      }).catch(() => sendEncrypted(request, response, {}));
      return;
    }

    if (pathname === '/api/app/mine/download/use') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        if (!isVipActive(uid)) {
          console.log('[download-use]', uid, 'not-vip');
          sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '开通会员即可获取下载次数', remainDownloadCount: 0, todayDownloadCount: 0, downloadCount: 0 }));
          return;
        }
        const wallet = syncDownloadWallet(uid);
        if (Number(wallet.downloadRemain || 0) <= 0) {
          console.log('[download-use]', uid, 'no-remain');
          sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '今日下载次数已用完，明日再来', remainDownloadCount: 0, todayDownloadCount: 0, downloadCount: 0 }));
          return;
        }
        wallet.downloadRemain = Math.max(0, Number(wallet.downloadRemain || 0) - 1);
        wallet.downloadCount = Math.max(0, Number(wallet.downloadCount || 0)) + 1;
        wallet.downloadTodayCount = Math.max(0, Number(wallet.downloadTodayCount || 0)) + 1;
        const user = getUser(uid);
        if (!Array.isArray(user.downloadRecords)) user.downloadRecords = [];
        user.downloadRecords.unshift({ at: new Date().toISOString(), record: body && body.record || body || null });
        if (user.downloadRecords.length > 100) user.downloadRecords.length = 100;
        saveAppState();
        console.log('[download-use]', uid, 'ok', wallet.downloadRemain, JSON.stringify(body || {}).slice(0, 200));
        sendJson(request, response, 200, encryptedResponse({
          success: true, status: 1, msg: '成功',
          remainDownloadCount: wallet.downloadRemain,
          todayDownloadCount: wallet.downloadTodayCount,
          downloadCount: wallet.downloadCount,
        }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 400, msg: '下载失败，请稍后重试', remainDownloadCount: 0, todayDownloadCount: 0 })));
      return;
    }

    if (pathname === '/api/app/media/drama/download/authorize' || pathname === '/media/drama/download/authorize') {
      readJsonBody(request).then(async (body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const contentId = String((body && (body.contentId || body.contentID || body.videoId || body.videoID || body.id || body.vid)) || '').trim();
        const mediaId = String((body && (body.mediaId || body.mediaID || body.dramaId || body.dramaID)) || '').trim();
        console.log('[drama-authorize]', uid, contentId || '-', mediaId || '-', JSON.stringify(body || {}).slice(0, 220));
        const unlocked = Boolean(contentId) && isDramaContentUnlocked(uid, contentId);
        if (!unlocked && !isVipActive(uid) && !isPresaleOpened(uid)) {
          sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '请先开通会员或解锁本剧' }));
          return;
        }
        let info = contentId ? mediaContentCache.get(contentId) : null;
        if (!info && contentId && readOfficialToken()) {
          try {
            info = await officialApiJson(`/api/app/media_content/info?id=${encodeURIComponent(contentId)}`);
            if (info && typeof info === 'object') {
              mediaContentCache.set(contentId, info);
              if (mediaContentCache.size > 300) mediaContentCache.delete(mediaContentCache.keys().next().value);
            }
          } catch {}
        }
        const stored = (contentId && getUser(uid).dramaUnlocks[contentId]) || {};
        const source = String(stored.videoUrl || stored.h265Url || (info && (info.videoUrl || info.previewVideoUrl)) || '').trim();
        if (!source) {
          sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '当前剧集暂无可下载片源' }));
          return;
        }
        if (contentId) {
          playbackInfoCache.set(contentId, { sourceURL: source, freeTime: 0 });
          if (playbackInfoCache.size > 300) playbackInfoCache.delete(playbackInfoCache.keys().next().value);
        }
        const template = HOME_VIDEOS.find((item) => item && item.id && !String(item.id).startsWith('local-video')) || HOME_VIDEOS[0] || {};
        const videoId = contentId || mediaId;
        if (!videoId) {
          sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '视频信息异常，请重试' }));
          return;
        }
        const video = {
          ...template,
          id: videoId,
          title: String((info && (info.name || info.title)) || stored.title || template.title || '短剧'),
          playTime: Number((info && info.playTime) || stored.playTime || template.playTime || 0),
          cover: String((info && info.cover) || stored.cover || template.cover || ''),
          downloadAllow: 1,
        };
        sendJson(request, response, 200, encryptedResponse(withLocalPlayback(video, uid)));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ status: 400, msg: '视频信息异常，请重试' })));
      return;
    }

    if (pathname === '/api/app/mine/feedback') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const list = getUser(uid).feedback || [];
        sendEncrypted(request, response, { list, hasNext: false, total: list.length });
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const content = String((body && (body.content || body.text || body.desc || body.message || body.feedback || body.remark)) || '').trim();
        if (!content) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '请填写反馈内容' }));
          return;
        }
        const record = {
          id: `fb${Date.now()}`,
          uid,
          content,
          contact: String((body && (body.contact || body.mobile || body.phone || body.email)) || ''),
          type: (body && (body.type || body.feedbackType)) || 0,
          images: Array.isArray(body && (body.images || body.pics || body.imgs)) ? (body.images || body.pics || body.imgs) : [],
          status: 1,
          createdAt: new Date().toISOString(),
        };
        user.feedback.unshift(record);
        if (user.feedback.length > 100) user.feedback.length = 100;
        if (!Array.isArray(appState.feedback)) appState.feedback = [];
        appState.feedback.unshift(record);
        if (appState.feedback.length > 1000) appState.feedback.length = 1000;
        saveAppState();
        console.log('[feedback]', uid, content.slice(0, 60));
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '提交成功', id: record.id, feedback: record }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '提交失败' })));
      return;
    }

    if (pathname === '/api/app/mine/publish/delete') {
      const doDelete = (body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const id = String((body && (body.id || body.postID || body.postId || body.contentID || body.contentId || body.pid)) || searchParams.get('id') || searchParams.get('postId') || '').trim();
        const idx = (appState.socialPosts || []).findIndex((p) => p && String(p.id) === id);
        if (!id || idx < 0) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '作品不存在或已删除' }));
          return;
        }
        const post = appState.socialPosts[idx];
        if (post.uid !== undefined && Number(post.uid) !== uid) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '无权删除该作品' }));
          return;
        }
        appState.socialPosts.splice(idx, 1);
        appState.socialComments = (appState.socialComments || []).filter((c) => c && String(c.contentId || '') !== id);
        saveAppState();
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '删除成功', deleted: true, id }));
      };
      if (request.method === 'GET' || request.method === 'HEAD') doDelete(Object.fromEntries(searchParams.entries()));
      else readJsonBody(request).then(doDelete).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '删除失败' })));
      return;
    }

    if (pathname === '/api/app/mine/mobileLoginOnly') {
      sendEncrypted(request, response, {});
      return;
    }

    if (pathname === '/api/app/mine/iIncomes') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      const incomes = (user.transactions || []).filter((t) => {
        if (!t) return false;
        const type = String(t.type || '');
        if (type === 'recharge' || type === 'withdraw') return false;
        return Number(t.coins || 0) > 0 || Number(t.money || 0) > 0 || Number(t.integral || 0) > 0 || ['reward', 'checkin'].includes(type);
      });
      const list = incomes.map((t, i) => buildBillEntry(t, i, uid));
      sendEncrypted(request, response, { list, hasNext: false, total: list.length });
      return;
    }

    if (pathname === '/api/app/media_bookshelf/list' || pathname === '/api/app/media_bookshelf/add' || pathname === '/api/app/media_bookshelf/del' || pathname === '/api/app/media/my_buy' || pathname === '/media/my_buy') {
      if (pathname === '/api/app/media/my_buy' || pathname === '/media/my_buy') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const list = Object.values(user.mediaBuys || {}).filter(Boolean);
        sendEncrypted(request, response, { list: list.length ? list : null, hasNext: false, total: list.length });
        return;
      }
      if (pathname === '/api/app/media_bookshelf/list') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const list = Object.values(user.mediaBookshelf || {}).filter(Boolean);
        sendEncrypted(request, response, { list: list.length ? list : null, hasNext: false, total: list.length });
        return;
      }
      const handleShelfWrite = async (body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        if (pathname === '/api/app/media_bookshelf/del') {
          const removed = mediaShelfDelete(uid, body || {});
          sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, removed }));
          return;
        }
        const record = await mediaShelfAdd(uid, body || {});
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, id: record.id, media: record, data: record }));
      };
      if (request.method === 'GET' || request.method === 'HEAD') {
        handleShelfWrite(Object.fromEntries(searchParams.entries())).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '操作失败' })));
      } else {
        readJsonBody(request).then(handleShelfWrite).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '操作失败' })));
      }
      return;
    }

    if (pathname === '/api/app/mine/buyVid') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      const list = Object.values(user.unlocks).map((record) => withLocalPlayback({
        id: record.videoId, title: record.title || '已购视频', cover: record.cover || '',
        coverThumb: record.coverThumb || '', playTime: Number(record.playTime || 0),
        vidStatus: { hasPaid: true },
      }, uid));
      sendEncrypted(request, response, { list, hasNext: false, total: list.length });
      return;
    }

    if (pathname === '/api/app/mine/zhangdan') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      const now = new Date();
      const qMonth = Number(searchParams.get('month') || searchParams.get('m') || 0);
      const qYear = Number(searchParams.get('year') || searchParams.get('y') || 0);
      const month = qMonth > 0 ? qMonth : now.getMonth() + 1;
      const year = qYear > 0 ? qYear : now.getFullYear();
      let txs = (user.transactions || []).slice();
      if (qMonth > 0 || qYear > 0) {
        txs = txs.filter((t) => {
          const d = new Date(t.at || t.createdAt || 0);
          if (Number.isNaN(d.getTime())) return false;
          return d.getMonth() + 1 === month && d.getFullYear() === year;
        });
      }
      let runningBalance = Number(user.wallet.amount || 0);
      const list = txs.map((t, i) => {
        const entry = buildBillEntry(t, i, uid, runningBalance);
        runningBalance -= Number(t && t.coins || 0);
        return entry;
      });
      const incomeCoins = txs.reduce((acc, t) => acc + Math.max(0, Number(t.coins || 0)), 0);
      const expendCoins = txs.reduce((acc, t) => acc + Math.min(0, Number(t.coins || 0)), 0);
      sendEncrypted(request, response, {
        income: incomeCoins.toFixed(2),
        incomeCoins,
        expenditure: expendCoins.toFixed(2),
        expenditureCoins: Math.abs(expendCoins),
        hasNext: false,
        list,
        haxNextMonth: false,
        month,
        year,
      });
      return;
    }

    if (pathname === '/api/app/withdraw/order') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const kind = String(searchParams.get('type') || searchParams.get('orderType') || '').toLowerCase();
        const withdrawals = (user.withdrawals || []).map((w, i) => ({ ...w, orderType: 'withdraw', title: w.title || '提现', createdAt: w.createdAt || w.at || '' }));
        const recharges = (user.orders || []).map((o, i) => {
          const rawStatus = o && o.status;
          const statusNum = rawStatus === undefined || rawStatus === null ? 1 : Number(rawStatus);
          const cleanStatus = Number.isFinite(statusNum) ? statusNum : 1;
          return {
            ...o, orderType: 'recharge', title: o.title || `充值 ${o.typeName || ''}`.trim(),
            amount: o.amount || o.coins || 0, status: cleanStatus,
            statusText: o.statusText || (cleanStatus === 1 ? '已完成' : cleanStatus === 0 ? '待支付' : cleanStatus === 2 ? '已退款' : '处理中'),
            createdAt: o.createdAt || o.at || '', time: o.at || o.createdAt || '',
          };
        });
        let list = [...withdrawals, ...recharges];
        if (kind.includes('withdraw') || kind === 'withdrawal') list = withdrawals;
        else if (kind.includes('recharge')) list = recharges;
        list.sort((a, b) => new Date(b.createdAt || b.time || 0) - new Date(a.createdAt || a.time || 0));
        sendEncrypted(request, response, { list, hasNext: false, total: list.length, orders: list });
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const amount = Number((body && (body.amount || body.money || body.coins)) || 0);
        if (!Number.isFinite(amount) || !(amount > 0)) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '提现金额不正确' }));
          return;
        }
        const wallet = user.wallet || (user.wallet = { ...LOCAL_WALLET, uid });
        const available = Number(wallet.money || 0);
        if (!Number.isFinite(available) || available + 1e-8 < amount) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '可提现余额不足' }));
          return;
        }
        const now = new Date().toISOString();
        const suffix = crypto.randomBytes(3).toString('hex');
        const withdrawId = `WD${Date.now()}${suffix}`;
        wallet.money = Math.max(0, Number((available - amount).toFixed(2)));
        wallet.freezeAmount = Number((Number(wallet.freezeAmount || 0) + amount).toFixed(2));
        const record = {
          id: withdrawId,
          orderId: withdrawId,
          uid, amount, money: amount, coins: 0,
          type: 'withdraw', orderType: 'withdraw', title: '提现申请',
          account: String((body && (body.account || body.alipay || body.bankCard || body.walletAddress || body.address)) || ''),
          status: 1, statusText: '处理中', fundsFrozen: true,
          createdAt: now, at: now,
        };
        user.withdrawals.unshift(record);
        if (user.withdrawals.length > 100) user.withdrawals.length = 100;
        if (!Array.isArray(user.transactions)) user.transactions = [];
        user.transactions.unshift({ type: 'withdraw', orderId: record.orderId, coins: 0, money: -amount, status: 'pending', at: now });
        if (user.transactions.length > 200) user.transactions.length = 200;
        saveAppState();
        console.log('[withdraw-order]', uid, amount, 'frozen');
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '提现申请已提交', order: record, data: record, wallet }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '提交失败' })));
      return;
    }

    if (pathname === '/api/app/backpack') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = ensureGrowthState(uid);
      const list = [];
      for (const [itemId, raw] of Object.entries(user.integralItems || {})) {
        const count = typeof raw === 'number' ? raw : Number(raw && (raw.count || raw.num || raw.quantity) || 0);
        if (!(count > 0)) continue;
        const product = LOCAL_INTEGRAL_PRODUCTS.find((p) => p.id === itemId);
        list.push({
          id: itemId, itemId, name: (product && product.name) || (raw && raw.name) || '兑换物品',
          title: (product && product.name) || (raw && raw.name) || '兑换物品',
          type: (product && product.type) || (raw && raw.type) || 0,
          count, num: count, quantity: count,
          img: (product && product.img) || '', expireAt: '', status: 1,
        });
      }
      const watchCoupons = Number(user.watchCoupons || 0);
      if (watchCoupons > 0) list.push({ id: 'watch_coupon', itemId: 'watch_coupon', name: '观影券', title: '观影券', type: 4, count: watchCoupons, num: watchCoupons, quantity: watchCoupons, status: 1 });
      for (const c of (user.coupons || [])) list.push({ ...c, count: Number(c.count || 1), num: Number(c.count || 1) });
      sendEncrypted(request, response, { list, backpack: list, hasNext: false, total: list.length });
      return;
    }

    if (pathname === '/api/app/coupon/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = ensureGrowthState(uid);
      const list = [];
      for (const c of (user.coupons || [])) {
        list.push({
          id: c.id || `cp${Date.now()}`, couponId: c.id || '', title: c.title || c.name || '优惠券',
          name: c.name || c.title || '优惠券', type: c.type || 0, amount: Number(c.amount || 0),
          count: Number(c.count || 1), status: Number(c.status || 0), expireAt: c.expireAt || '',
          desc: c.desc || '', createdAt: c.createdAt || '',
        });
      }
      const watchCoupons = Number(user.watchCoupons || 0);
      if (watchCoupons > 0) {
        for (let i = 0; i < Math.min(watchCoupons, 20); i += 1) {
          list.push({
            id: `watch-coupon-${i + 1}`, couponId: 'watch_coupon', title: '观影券', name: '观影券',
            type: 4, amount: 1, count: 1, status: 0, expireAt: '', desc: '可免费观看一部视频', createdAt: '',
          });
        }
      }
      sendEncrypted(request, response, { list, hasNext: false, total: list.length });
      return;
    }

    if (pathname === '/api/app/share/output') {
      const buildShare = (body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const user = getUser(uid);
        const contentId = String((body && (body.contentId || body.contentID || body.videoId || body.videoID || body.id || body.postId)) || searchParams.get('id') || '').trim();
        const id = `sh${Date.now()}`;
        const url = `${LOCAL_PUBLIC_BASE}/share/${id}`;
        const record = { id, uid, contentId, url, shareUrl: url, title: String((body && (body.title || body.name)) || ''), createdAt: new Date().toISOString() };
        if (!Array.isArray(user.shareRecords)) user.shareRecords = [];
        user.shareRecords.unshift(record);
        if (user.shareRecords.length > 100) user.shareRecords.length = 100;
        saveAppState();
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, ...record }));
      };
      if (request.method === 'GET' || request.method === 'HEAD') buildShare(Object.fromEntries(searchParams.entries()));
      else readJsonBody(request).then(buildShare).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '生成失败' })));
      return;
    }

    if (pathname === '/api/app/mine/certificate/qr') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const code = `CERT${uid}`;
      sendEncrypted(request, response, {
        success: true, status: 1, qrCode: '', code,
        url: `${LOCAL_PUBLIC_BASE}/mine/certificate/${code}`,
        verifyUrl: `${LOCAL_PUBLIC_BASE}/mine/certificate/${code}`,
        expireAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      });
      return;
    }

    if (pathname === '/api/app/mine/migration/status' || pathname === '/api/app/mine/migration/verify' || pathname === '/api/app/mine/migration/confirm' || pathname === '/api/app/mine/migration/cancel') {
      const queryUid = Number(searchParams.get('uid') || 0);
      const handleMigration = (uid, body) => {
        const user = getUser(uid);
        if (!user.migration || typeof user.migration !== 'object') user.migration = { status: 'none', verified: false };
        const respond = (extra) => {
          const m = user.migration || { status: 'none', verified: false };
          const { status: _mStatus, ...mRest } = m;
          sendJson(request, response, 200, encryptedResponse({
            success: true, status: 1, migrationStatus: m.status || 'none', verified: Boolean(m.verified),
            canMigration: m.status !== 'done', ...mRest, ...(extra || {}),
          }));
        };
        if (pathname.endsWith('/status')) {
          respond();
          return;
        }
        const action = pathname.split('/').pop();
        if (action === 'verify') {
          user.migration.verified = true;
          if (user.migration.status === 'none') user.migration.status = 'verified';
        } else if (action === 'confirm') {
          user.migration.verified = true;
          user.migration.status = 'done';
          user.migration.confirmedAt = new Date().toISOString();
          user.migration.code = String((body && (body.code || body.migrationCode || body.verifyCode)) || `MG${uid}${Date.now().toString(36).toUpperCase()}`);
        } else if (action === 'cancel') {
          user.migration = { status: 'none', verified: false };
          user.migration.cancelledAt = new Date().toISOString();
        }
        user.migration.updatedAt = new Date().toISOString();
        saveAppState();
        respond();
      };
      if (pathname.endsWith('/status') || request.method === 'GET' || request.method === 'HEAD') {
        handleMigration(queryUid || DEFAULT_UID, {});
        return;
      }
      readJsonBody(request).then((body) => {
        const uid = queryUid || Number((body && body.uid) || 0) || DEFAULT_UID;
        handleMigration(uid, body || {});
      }).catch(() => handleMigration(queryUid || DEFAULT_UID, {}));
      return;
    }

    if (pathname === '/api/app/product/buy') {
      readJsonBody(request).then(async (body) => {
        const uid = Number(searchParams.get('uid') || (body && body.uid) || DEFAULT_UID);
        const productID = body && typeof body === 'object' ? String(body.productID || body.productId || '') : '';
        const isPresaleBuy = Boolean(body && typeof body === 'object' && (Number(body.productType) === 21 || productID === PRESALE_PRODUCT_ID));
        if (isPresaleBuy) {
          const presaleProduct = productID ? findVipProduct(productID) : null;
          const order = createPendingOrder(uid, {
              payChannel: choosePayChannelKey(body),
            type: 'presale',
            productId: productID || PRESALE_PRODUCT_ID,
            productName: (presaleProduct && (presaleProduct.productName || presaleProduct.newName)) || '预售卡',
            packageName: (presaleProduct && (presaleProduct.productName || presaleProduct.newName)) || '预售卡',
            money: Number((presaleProduct && (presaleProduct.discountedPrice || presaleProduct.price)) || 0),
            amount: Number((presaleProduct && (presaleProduct.discountedPrice || presaleProduct.price)) || 0),
          });
          console.log('[presale-buy]', uid, 'pending', order.orderId, JSON.stringify(body).slice(0, 260));
          const payUrl = orderPayUrl(order);
          sendJson(request, response, 200, encryptedResponse({
            hasPaid: false, unlocked: false, success: true, status: 0, payStatus: 0,
            mode: 'url', payType: 'online_pay', orderId: order.orderId, orderNo: order.orderId,
            payUrl, url: payUrl, qrCode: '',
            advanceStatus: buildPresaleAdvanceStatus(uid), order,
            wallet: getUser(uid).wallet,
          }));
          return;
        }
        const vipProduct = productID ? findVipProduct(productID) : null;
        if (vipProduct && Number(vipProduct.productType) === 0) {
          const order = createPendingOrder(uid, {
              payChannel: choosePayChannelKey(body),
            type: 'vip',
            productId: vipProduct.productID,
            productName: vipProduct.productName || vipProduct.newName || 'VIP会员',
            packageName: vipProduct.productName || vipProduct.newName || 'VIP会员',
            money: Number(vipProduct.discountedPrice || vipProduct.price || 0),
            amount: Number(vipProduct.discountedPrice || vipProduct.price || vipProduct.vipLevel || 0),
          });
          const payUrl = orderPayUrl(order);
          const vip = getVipState(uid);
          const profile = buildLoginProfile({ uid }, request);
          console.log('[vip-buy]', uid, vipProduct.productID, 'pending', order.orderId);
          sendJson(request, response, 200, encryptedResponse({
            hasPaid: false, unlocked: false, success: true, status: 0, payStatus: 0,
            mode: 'url', payType: 'online_pay', orderId: order.orderId, orderNo: order.orderId,
            payUrl, url: payUrl, qrCode: '',
            isVip: isVipActive(uid), vipLevel: isVipActive(uid) ? Number(vip.level || 1) : 0, vipName: isVipActive(uid) ? vip.name : '',
            vipExpireDate: isVipActive(uid) ? new Date(vip.expireAt).toISOString() : '1970-01-01T08:00:00+08:00', vip,
            userInfo: profile, wallet: getUser(uid).wallet, order,
          }));
          return;
        }
        const isDramaBuy = Boolean(body && typeof body === 'object'
          && (Number(body.productType) === 19 || body.source === 'drama_unlock'));
        if (isDramaBuy) {
          const contentId = String(body.contentID || body.contentId || '');
          const mediaId = String(body.productID || body.productId || '');
          let info = contentId ? mediaContentCache.get(contentId) : null;
          if (!info && contentId && readOfficialToken()) {
            try {
              info = await officialApiJson(`/api/app/media_content/info?id=${encodeURIComponent(contentId)}`);
              if (info) mediaContentCache.set(contentId, info);
            } catch {}
          }
          const ok = spendCoinsForDrama(uid, contentId, mediaId, info || {});
          const user = getUser(uid);
          console.log('[drama-buy]', uid, contentId || '-', mediaId || '-', ok ? 'ok' : 'fail', JSON.stringify(body).slice(0, 220));
          sendJson(request, response, 200, encryptedResponse({
            hasPaid: ok, unlocked: ok, success: ok, status: ok ? 1 : 0, payStatus: ok ? 1 : 0,
            vidStatus: { hasPaid: ok }, wallet: user.wallet,
          }));
          return;
        }
        let videoId = '';
        if (body && typeof body === 'object') {
          for (const key of ['videoID', 'videoId', 'vidID', 'vidId', 'vid']) {
            const found = findVideoId(body[key]);
            if (found) { videoId = found; break; }
          }
          if (!videoId && (body.source === 'video_mask' || body.productType === 1)) {
            for (const key of ['productID', 'productId']) {
              const found = findVideoId(body[key]);
              if (found) { videoId = found; break; }
            }
          }
          if (!videoId && typeof body.id === 'string' && (playbackCache.has(body.id) || videoInfoCache.has(body.id))) {
            videoId = body.id;
          }
        }
        console.log('[buy]', videoId || '-', JSON.stringify(body).slice(0, 260));
        let ok = false;
        if (videoId) {
          const cachedInfo = (playbackCache.get(videoId) && playbackCache.get(videoId).info)
            || (videoInfoCache.get(videoId) && videoInfoCache.get(videoId).data)
            || {};
          ok = spendCoinsForVideo(uid, videoId, cachedInfo);
          if (ok) prefetchPlaylist(videoId, uid);
        }
        const user = getUser(uid);
        sendJson(request, response, 200, encryptedResponse({
          hasPaid: ok, unlocked: ok, success: ok, status: ok ? 1 : 0, payStatus: ok ? 1 : 0,
          vidStatus: { hasPaid: ok }, wallet: user.wallet,
        }));
      }).catch(() => {
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (pathname === '/api/app/mine/portrait') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      if (request.method === 'GET' || request.method === 'HEAD') {
        const fallback = ['image/gy/8j/hw/la/aa283b9a2c6c443883da2c6dec05c19a.jpeg', 'image/e5/oq/hd/hi/2a120f6ebb44468b92a1f0c55b4a475c.jpeg', 'image/tl/gc/lk/5p/96586678db814f579e6eaf8ef55165bc.jpeg', 'image/hm/21/19/57/e5c625d1a903453e8fc8e3e3575c860b.jpeg', 'image/0v/h7/g1/tb/f3d02445d42e49b7915b843aecfb7c7c.jpeg', 'image/en/fl/su/8w/d7e168beed5c4742be13cf998613d112.jpeg', 'image/25/2q/gh/fd/a122e79c556c40c1a61e4ad55219134f.jpeg', 'image/6h/2k/gs/5x/6fe68e9d41ae4cbda2a5e34e64ba4af9.jpeg'];
        if (readOfficialToken()) {
          officialApiJson('/api/app/mine/portrait')
            .then((data) => {
              const list = Array.isArray(data) ? data : (Array.isArray(data && data.data) ? data.data : fallback);
              sendJson(request, response, 200, encryptedResponse({ data: list }));
            })
            .catch(() => sendJson(request, response, 200, encryptedResponse({ data: fallback })));
          return;
        }
        sendJson(request, response, 200, encryptedResponse({ data: fallback }));
        return;
      }
      const contentType = String(request.headers['content-type'] || '');
      const finishUpdate = (portrait) => {
        const result = applyUserProfile(uid, { portrait });
        console.log('[portrait-update]', uid, portrait);
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '更新成功', portrait: result.profile.portrait }));
      };
      if (contentType.includes('multipart/form-data') || contentType.includes('application/octet-stream')) {
        socialReadBodyBuffer(request).then((raw) => {
          const saved = socialSaveUpload(raw, contentType, uid);
          finishUpdate(saved.url);
        }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '上传失败' })));
        return;
      }
      readJsonBody(request).then((body) => {
        const b = body || {};
        const portrait = String(b.portrait || b.avatar || b.avatarUrl || b.url || b.coverImg || b.value || (b.key === 'portrait' ? b.value : '') || '');
        if (!portrait) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, msg: '头像不能为空' }));
          return;
        }
        finishUpdate(portrait);
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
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
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      const code = ensureMyInviteCode(user);
      const invitees = Object.values(appState.users || {}).filter((u) => u && String(u.invitedBy || '') === String(code));
      const list = invitees.map(inviteUserSummary);
      saveAppState();
      sendEncrypted(request, response, {
        inviterCode: code, inviteCode: code, code, myInviteCode: code,
        totalInvite: list.length, inviteCount: list.length, total: list.length,
        rewardCoins: list.length * 0, list, hasNext: false,
      });
      return;
    }

    if (pathname === '/api/app/userinvite/userlist' || pathname === '/api/app/mine/userinvite/userlist') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const user = getUser(uid);
      const code = ensureMyInviteCode(user);
      const invitees = Object.values(appState.users || {}).filter((u) => u && String(u.invitedBy || '') === String(code)).map(inviteUserSummary);
      const page = Math.max(1, Number(searchParams.get('page') || searchParams.get('pageNumber') || 1));
      const size = Math.max(1, Number(searchParams.get('size') || searchParams.get('pageSize') || 20));
      const start = (page - 1) * size;
      const list = invitees.slice(start, start + size);
      sendEncrypted(request, response, { list, hasNext: start + size < invitees.length, total: invitees.length });
      return;
    }

    if (pathname === '/api/app/userDetail') {
      const viewerUid = Number(request._authUid || searchParams.get('uid') || DEFAULT_UID);
      const targetUid = Number(searchParams.get('userID') || searchParams.get('id') || request._origQueryUidRaw || viewerUid);
      sendEncrypted(request, response, buildPublicProfile(targetUid || viewerUid, viewerUid));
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
        const loginBody = body && typeof body === 'object' && !Array.isArray(body) ? { ...body } : {};
        const tokenUid = resolveAppAuthUid(request, searchParams);
        loginBody.uid = tokenUid || resolveDeviceLoginUid(loginBody, request);
        sendJson(request, response, 200, encryptedResponse(buildLoginProfile(loginBody, request)));
      }).catch((error) => {
        if (error && error.code === 'REGISTER_RATE_LIMITED') {
          sendJson(request, response, 429, { code: 4290, msg: '注册过于频繁，请稍后再试', data: null });
          return;
        }
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (pathname === '/api/app/video/play' && request.method === 'POST') {
      readJsonBody(request).then(async (body) => {
        try {
          let wrapper;
          try {
            wrapper = await fetchOfficialVideoPlay(request.url, body, readOfficialToken());
          } catch (error) {
            if (!isOfficialAuthError(error)) throw error;
            await refreshOfficialToken('video-play');
            wrapper = await fetchOfficialVideoPlay(request.url, body, readOfficialToken());
          }
          if (wrapper && wrapper.code === 200) {
            sendJson(request, response, 200, rewriteDramaVideoPlayWrapper(wrapper, body));
            return;
          }
        } catch {}
        sendJson(request, response, 200, encryptedResponse({}));
      }).catch(() => {
        sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null });
      });
      return;
    }

    if (request.method === 'POST' && readOfficialToken() && (
      pathname === '/api/app/search/list'
      || pathname === '/api/app/vid/library/search'
      || pathname === '/api/app/media/search'
      || pathname === '/api/app/media/library/search'
      || pathname.startsWith('/api/app/live/')
      || pathname.startsWith('/api/app/ai/')
      || pathname.startsWith('/api/app/ai_text_to_novel/')
      || pathname.startsWith('/api/app/aimatev2/')
      || pathname.startsWith('/api/app/aiplaza/')
      || pathname.startsWith('/api/app/ads/')
    )) {
      readJsonBody(request).then(async (body) => {
        const uid = Number(searchParams.get('uid') || DEFAULT_UID);
        const payload = body && typeof body === 'object' && !Array.isArray(body) ? { ...body } : {};
        delete payload.uid;
        if (pathname.startsWith('/api/app/live/')) {
          if (!payload.time && payload.time !== 0) payload.time = Math.floor(Date.now() / 1000);
          if (pathname.includes('/anchor/list/')) {
            if (!payload.id) payload.id = payload.tagId || payload.moduleId || '';
            if (payload.tagId === undefined || payload.tagId === null) payload.tagId = '';
            payload.showType = 20;
            const pn = Number(payload.pageNumber || payload.pageNum || payload.page || 1);
            payload.pageNumber = Number.isFinite(pn) && pn > 0 ? pn : 1;
            const ps = Number(payload.pageSize || payload.size || 20);
            payload.pageSize = Number.isFinite(ps) && ps > 0 ? ps : 20;
          }
          if (pathname.includes('/anchor/watch/') && !payload.id && payload.anchorId) payload.id = payload.anchorId;
        }
        const forwardParams = new URLSearchParams(searchParams);
        forwardParams.delete('uid');
        const query = forwardParams.toString() ? `?${forwardParams.toString()}` : '';
        try {
          let data;
          if (pathname === '/api/app/media/search' || pathname === '/api/app/ai/undress/list') {
            const getParams = new URLSearchParams(forwardParams);
            for (const [k, v] of Object.entries(payload)) {
              if (v === undefined || v === null || typeof v === 'object') continue;
              getParams.set(k, String(v));
            }
            if (pathname === '/api/app/ai/undress/list') {
              if (!getParams.get('pageNumber')) getParams.set('pageNumber', String(payload.pageNumber || payload.pageNum || payload.page || 1));
              if (!getParams.get('pageSize')) getParams.set('pageSize', String(payload.pageSize || payload.size || 20));
              if (!getParams.has('tagId')) getParams.set('tagId', String(payload.tagId || ''));
              if (!getParams.get('showType')) getParams.set('showType', String(payload.showType || 10));
            }
            const getQuery = getParams.toString() ? `?${getParams.toString()}` : '';
            data = await officialApiJson(`${pathname}${getQuery}`);
            if (pathname === '/api/app/ai/undress/list' && (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.list))) {
              data = { count: 0, list: [] };
            }
          } else {
            data = await officialApiJsonPost(`${pathname}${query}`, payload);
          }
          if (pathname.startsWith('/api/app/live/') && (!data || typeof data !== 'object' || Array.isArray(data))) {
            data = pathname.includes('/watch/')
              ? { id: '', name: '', coverImg: '', url: '', country: '', vidWidth: 0, vidHeight: 0, isOnline: false, isNew: false, viewCount: 0 }
              : (pathname.includes('/module/list/')
                ? { module: [], recom: [] }
                : { list: [], hasNext: false, total: 0 });
          }
          if (pathname.startsWith('/api/app/media')) rewriteDramaPayload(data, uid);
          rewriteContentVideos(data, uid);
          socialRewritePayload(data, uid);
          sendJson(request, response, 200, encryptedResponse(data));
        } catch {
          if (pathname.startsWith('/api/app/live/')) {
            const fallback = pathname.includes('/watch/')
              ? { id: '', name: '', coverImg: '', url: '', country: '', vidWidth: 0, vidHeight: 0, isOnline: false, isNew: false, viewCount: 0 }
              : (pathname.includes('/module/list/')
                ? { module: [], recom: [] }
                : { list: [], hasNext: false, total: 0 });
            sendJson(request, response, 200, encryptedResponse(fallback));
            return;
          }
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        }
      }).catch(() => sendJson(request, response, 400, { code: 4000, msg: 'bad request', data: null }));
      return;
    }

    if (pathname === '/api/app/vid/play') {
      readJsonBody(request).then((body) => {
        const uid = Number((body && body.uid) || searchParams.get('uid') || DEFAULT_UID);
        const rawId = body && typeof body === 'object' ? String(body.videoID || body.videoId || body.vid || body.id || '').trim() : '';
        const videoId = findVideoId(body) || (/^[A-Za-z0-9_-]{1,64}$/.test(rawId) ? rawId : '');
        if (!videoId) {
          sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, isCan: false, msg: '参数错误' }));
          return;
        }
        const user = getUser(uid);
        if (!Array.isArray(user.playRecords)) user.playRecords = [];
        user.playRecords.unshift({ at: new Date().toISOString(), videoId, body: body || {} });
        if (user.playRecords.length > 200) user.playRecords.length = 200;
        saveAppState();
        sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, isCan: true }));
      }).catch(() => sendJson(request, response, 200, encryptedResponse({ success: false, status: 0, isCan: false, msg: '参数错误' })));
      return;
    }

    if (pathname === '/api/app/vid/uploadDotJson') {
      request.resume();
      sendJson(request, response, 200, encryptedResponse({ success: true, status: 1 }));
      return;
    }

    if (pathname === '/api/app/im/token' || pathname === '/api/app/im/user-id') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const token = Buffer.from(`local:${uid}`).toString('base64');
      if (pathname.endsWith('/token')) sendEncrypted(request, response, { token, imToken: token, userId: uid, uid, expireAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString() });
      else sendEncrypted(request, response, { userId: uid, uid, imUserId: uid, name: getUserProfile(uid).name || `用户${uid}` });
      return;
    }

    if (pathname === '/api/app/im/friend/ensure') {
      readJsonBody(request).then((body) => sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, ...(body && typeof body === 'object' ? body : {}) }))).catch(() => sendJson(request, response, 200, encryptedResponse({ success: true, status: 1 })));
      return;
    }

    if (pathname === '/api/app/im/message/send') {
      readJsonBody(request).then(() => sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '发送成功' }))).catch(() => sendJson(request, response, 200, encryptedResponse({ success: true, status: 1, msg: '发送成功' })));
      return;
    }

    if (pathname === '/api/app/im/ad') {
      sendEncrypted(request, response, { list: [], hasNext: false, total: 0 });
      return;
    }

    if (pathname === '/api/app/im/domains/config') {
      sendEncrypted(request, response, { imEnabled: false, domains: [], socketURL: '', version: 1 });
      return;
    }

    if (pathname === '/api/app/ping/store_url') {
      if (readOfficialToken()) {
        const query = request.url.includes('?') ? request.url.slice(request.url.indexOf('?')) : '';
        officialApiJson('/api/app/ping/store_url' + query)
          .then((data) => sendJson(request, response, 200, encryptedResponse(typeof data === 'string' ? data : ((data && (data.url || data.storeUrl)) || 'https://hgdj2.cyou/'))))
          .catch(() => sendJson(request, response, 200, encryptedResponse('https://hgdj2.cyou/')));
        return;
      }
      sendJson(request, response, 200, encryptedResponse('https://hgdj2.cyou/'));
      return;
    }

    if (pathname === '/api/app/userDetail/batch') {
      const rawIds = String(searchParams.get('uids') || searchParams.get('ids') || searchParams.get('uid') || '');
      const ids = rawIds.split(',').map((x) => Number(x.trim())).filter((n) => Number.isFinite(n) && n > 0);
      const list = ids.map((id) => {
        const p = getUserProfile(id);
        return {
          uid: id, id: String(id), name: p.name || `用户${id}`, portrait: p.portrait || '',
          summary: p.summary || '', gender: p.gender || '', vipLevel: Number(getVipState(id) ? getVipState(id).level || 0 : 0),
        };
      });
      sendEncrypted(request, response, { list, hasNext: false, total: list.length });
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      request.resume();
      response.setHeader('allow', 'GET, HEAD');
      sendJson(request, response, 405, { code: 4050, msg: 'method not allowed', data: null });
      return;
    }

    if (pathname === '/healthz') {
      sendJson(request, response, 200, {
        status: 'ok',
        service: serviceName,
        stage: 'bootstrap',
        officialToken: officialTokenHealth.ok === null ? 'unknown' : (officialTokenHealth.ok ? 'ok' : 'invalid'),
        officialTokenCheckedAt: officialTokenHealth.checkedAt || null,
        officialTokenRefresh: {
          configured: officialAccountConfigured(),
          lastAttemptAt: officialTokenRefresh.lastAttemptAt || null,
          lastSuccessAt: officialTokenRefresh.lastSuccessAt || null,
          lastError: officialTokenRefresh.lastError || '',
          lastReason: officialTokenRefresh.lastReason || '',
        },
      });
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

    if (pathname === '/api/app/media/drama/home') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const moduleId = String(searchParams.get('moduleId') || '');
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      const query = forwardParams.toString() ? '?' + forwardParams.toString() : '';
      const loadFallback = async () => {
        const active = await officialApiJson('/api/app/media/drama/home?moduleId=6ad5e781d7e9ef93f321ed2b');
        if (!active || typeof active !== 'object' || !active.grid || !Array.isArray(active.grid.list) || !active.grid.list.length) return null;
        return { ...active, moduleId: moduleId || active.moduleId, enabled: true };
      };
      if (!readOfficialToken()) {
        rewriteDramaPayload({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); socialRewritePayload({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); sendJson(request, response, 200, encryptedResponse({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }));
        return;
      }
      officialApiJson(pathname + query)
        .then(async (data) => {
          if (data && typeof data === 'object' && data.enabled !== false && data.grid && Array.isArray(data.grid.list) && data.grid.list.length) {
            rewriteDramaPayload(data, uid); socialRewritePayload(data, uid); sendJson(request, response, 200, encryptedResponse(data));
            return;
          }
          const fallback = await loadFallback();
          if (fallback) {
            rewriteDramaPayload(fallback, uid); socialRewritePayload(fallback, uid); sendJson(request, response, 200, encryptedResponse(fallback));
            return;
          }
          rewriteDramaPayload(data && typeof data === 'object' && !Array.isArray(data) ? data : { moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); socialRewritePayload(data && typeof data === 'object' && !Array.isArray(data) ? data : { moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); sendJson(request, response, 200, encryptedResponse(data && typeof data === 'object' && !Array.isArray(data) ? data : { moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }));
        })
        .catch(async () => {
          try {
            const fallback = await loadFallback();
            if (fallback) { rewriteDramaPayload(fallback, uid); socialRewritePayload(fallback, uid); sendJson(request, response, 200, encryptedResponse(fallback)); return; }
          } catch {}
          rewriteDramaPayload({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); socialRewritePayload({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }, uid); sendJson(request, response, 200, encryptedResponse({ moduleId, enabled: false, banners: [], grid: { list: [], hasNext: false }, topics: [] }));
        });
      return;
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && pathname.startsWith('/api/app/media') && readOfficialToken()) {
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      if (pathname === '/api/app/media/drama/topic/works') {
        if (!forwardParams.get('pageNumber')) forwardParams.set('pageNumber', '1');
        if (!forwardParams.get('pageSize')) forwardParams.set('pageSize', '20');
      }
      const query = forwardParams.toString() ? `?${forwardParams.toString()}` : '';
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      officialApiJson(`${pathname}${query}`)
        .then((data) => {
          if (pathname === '/api/app/media_content/info' && data && typeof data === 'object') {
            const contentId = String(searchParams.get('id') || data.id || '');
            if (contentId && !mediaContentCache.has(contentId)) mediaContentCache.set(contentId, JSON.parse(JSON.stringify(data)));
          }
          rewriteDramaPayload(data, uid);
          socialRewritePayload(data, uid);
          sendJson(request, response, 200, encryptedResponse(data));
        })
        .catch(() => {
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
        });
      return;
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && readOfficialToken() && pathname === '/api/app/ai/undress/list') {
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      if (!forwardParams.get('pageNumber')) forwardParams.set('pageNumber', '1');
      if (!forwardParams.get('pageSize')) forwardParams.set('pageSize', '20');
      if (!forwardParams.has('tagId')) forwardParams.set('tagId', '');
      if (!forwardParams.get('showType')) forwardParams.set('showType', '10');
      officialApiJson(`${pathname}?${forwardParams.toString()}`)
        .then((data) => {
          if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.list)) data = { count: 0, list: [] };
          sendJson(request, response, 200, encryptedResponse(data));
        })
        .catch(() => {
          sendJson(request, response, 200, encryptedResponse({ count: 0, list: [] }));
        });
      return;
    }

    if (pathname === '/api/app/vid/recommend/list') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const pageNumber = Math.max(1, parseInt(searchParams.get('pageNumber') || '1', 10) || 1);
      const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10) || 20));
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      const query = forwardParams.toString() ? '?' + forwardParams.toString() : '';
      const loadFallback = async () => {
        const home = await officialApiJson('/api/app/vid/home/new/list?pageNumber=1&pageSize=50');
        const raw = Array.isArray(home && home.videos) ? home.videos : [];
        const all = raw.filter((v) => v && v.id).map((v) => ({ ...v, id: String(v.id) }));
        const start = (pageNumber - 1) * pageSize;
        return { list: all.slice(start, start + pageSize), hasNext: start + pageSize < all.length };
      };
      const sendRec = (data) => {
        rewriteContentVideos(data, uid);
        sendJson(request, response, 200, encryptedResponse(data));
      };
      if (!readOfficialToken()) {
        sendJson(request, response, 200, encryptedResponse({ list: [], hasNext: false, updatedAt: '' }));
        return;
      }
      officialApiJson(pathname + query)
        .then(async (data) => {
          if (data && typeof data === 'object' && !Array.isArray(data) && Array.isArray(data.list) && data.list.length) {
            sendRec(data);
            return;
          }
          const fallback = await loadFallback();
          const now = new Date();
          const updatedAt = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
          sendRec({ ...(data && typeof data === 'object' && !Array.isArray(data) ? data : {}), list: fallback.list, hasNext: fallback.hasNext, updatedAt });
        })
        .catch(async () => {
          try {
            const fallback = await loadFallback();
            sendRec({ list: fallback.list, hasNext: fallback.hasNext, updatedAt: '' });
          } catch {
            sendJson(request, response, 200, encryptedResponse({ list: [], hasNext: false, updatedAt: '' }));
          }
        });
      return;
    }

    if (pathname === '/api/app/vid/ranking') {
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const pageNumber = Math.max(1, parseInt(searchParams.get('pageNumber') || '1', 10) || 1);
      const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10) || 20));
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      const query = forwardParams.toString() ? '?' + forwardParams.toString() : '';
      const loadFallback = async () => {
        const home = await officialApiJson('/api/app/vid/home/new/list?pageNumber=1&pageSize=50');
        const raw = Array.isArray(home && home.videos) ? home.videos : (Array.isArray(home && home.list) ? home.list : []);
        const all = raw.filter((v) => v && (v.id || v.vidId)).map((v, idx) => {
          const item = { ...v, id: String(v.id || v.vidId) };
          item.vidStatus = { ...(item.vidStatus && typeof item.vidStatus === 'object' ? item.vidStatus : {}), todayRank: idx + 1 };
          return item;
        });
        const start = (pageNumber - 1) * pageSize;
        return { list: all.slice(start, start + pageSize), hasNext: start + pageSize < all.length };
      };
      const sendRanking = (data) => {
        rewriteContentVideos(data, uid);
        sendJson(request, response, 200, encryptedResponse(data));
      };
      if (!readOfficialToken()) {
        sendJson(request, response, 200, encryptedResponse({ list: [], hasNext: false }));
        return;
      }
      officialApiJson(pathname + query)
        .then(async (data) => {
          if (data && typeof data === 'object' && !Array.isArray(data) && Array.isArray(data.list) && data.list.length) {
            sendRanking(data);
            return;
          }
          const fallback = await loadFallback();
          sendRanking({ ...(data && typeof data === 'object' && !Array.isArray(data) ? data : {}), list: fallback.list, hasNext: fallback.hasNext });
        })
        .catch(async () => {
          try {
            const fallback = await loadFallback();
            sendRanking({ list: fallback.list, hasNext: fallback.hasNext });
          } catch {
            sendJson(request, response, 200, encryptedResponse({ list: [], hasNext: false }));
          }
        });
      return;
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && readOfficialToken() && pathname.startsWith('/api/app/')) {
      const forwardParams = new URLSearchParams(searchParams);
      forwardParams.delete('uid');
      if (/^\/api\/app\/vid\/module\//.test(pathname)) {
        if (!forwardParams.get('pageNumber')) forwardParams.set('pageNumber', '1');
        if (!forwardParams.get('pageSize')) forwardParams.set('pageSize', '20');
      }
      const forwardQuery = forwardParams.toString() ? `?${forwardParams.toString()}` : '';
      const uid = Number(searchParams.get('uid') || DEFAULT_UID);
      const cacheable = /^\/api\/app\/(?:vid|media|home|homePage|search|videoType|rank|index|movie)\//.test(pathname)
        && !pathname.startsWith('/api/app/vid/m3u8/');
      let cacheKey = '';
      if (cacheable) {
        cacheKey = `${pathname}${forwardQuery}`;
        const hit = proxyGetCache.get(cacheKey);
        if (hit && hit.expiresAt > Date.now()) {
          try {
            const data = JSON.parse(hit.json);
            rewriteContentVideos(data, uid);
            socialRewritePayload(data, uid);
            sendJson(request, response, 200, encryptedResponse(data));
            return;
          } catch {}
        }
      }
      officialApiJson(`${pathname}${forwardQuery}`)
        .then((data) => {
          if (cacheable && data && typeof data === 'object') {
            try {
              proxyGetCache.set(cacheKey, { json: JSON.stringify(data), expiresAt: Date.now() + 10 * 1000 });
              if (proxyGetCache.size > 200) proxyGetCache.delete(proxyGetCache.keys().next().value);
            } catch {}
          }
          rewriteContentVideos(data, uid);
          socialRewritePayload(data, uid);
          sendJson(request, response, 200, encryptedResponse(data));
        })
        .catch(() => {
          sendJson(request, response, 502, { code: 5020, msg: 'upstream unavailable', data: null });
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
  const tokenCheckInterval = Number(process.env.HG_TOKEN_CHECK_INTERVAL_MS || 10 * 60 * 1000);
  if (Number.isFinite(tokenCheckInterval) && tokenCheckInterval >= 1000) {
    const firstCheck = setTimeout(() => { checkOfficialTokenHealth().catch(() => {}); }, 3000);
    firstCheck.unref();
    const tokenCheckTimer = setInterval(() => { checkOfficialTokenHealth().catch(() => {}); }, tokenCheckInterval);
    tokenCheckTimer.unref();
  }
  let shuttingDown = false;
  const shutdown = (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    if (appStateSaveTimer) { clearTimeout(appStateSaveTimer); appStateSaveTimer = null; }
    if (appStateSaveRetryTimer) { clearTimeout(appStateSaveRetryTimer); appStateSaveRetryTimer = null; }
    flushAppStateSync();
    try { server.close(); } catch {}
    process.exit(0);
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

module.exports = { createHttpServer, encryptHashData, deriveKeyIv, buildLoginProfile };

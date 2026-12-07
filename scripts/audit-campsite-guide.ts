import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { campsiteSpots, campsiteRegions } from '../lib/campsite-guide-data';
import { candidateCampsites, newCampsites, campsiteUpdates } from '../lib/campsite-review-20261206';

const rows = campsiteSpots.map(s => ({ ...s, imageExists: !s.photoUrl?.startsWith('/') || existsSync(`public${s.photoUrl}`) }));
mkdirSync('reports', { recursive: true });
const before = JSON.parse(readFileSync('reports/campsite-before-2026-12-06.json', 'utf8')) as typeof rows;
assert.equal(new Set(rows.map(s => s.slug)).size, rows.length, 'Duplicate campsite slug');
for (const old of before) {
  const retained = rows.find(s => s.slug === old.slug);
  assert.ok(retained, `Existing campsite removed: ${old.name}`);
  assert.equal(retained.status, old.status, `Existing operating status changed: ${old.name}`);
}
for (const key of Object.keys(campsiteUpdates)) assert.ok(rows.some(s => s.slug === key), `Unused correction: ${key}`);
assert.equal(rows.filter(s => !s.imageExists).length, 0, 'Missing photo file');
assert.equal(rows.find(s => s.slug === 'nuluhon-homestay-and-campsite')?.region, 'ranau');
assert.ok(newCampsites.every(s => s.activityEvidence && s.activitySourceUrl), 'New campsite lacks activity evidence');
assert.equal(rows.filter(s => s.slug === 'melangkap-recreation-centre').length, 1);
assert.equal(rows.find(s => s.slug === 'hooga-glamping-area')?.facebookUrl, undefined);
assert.equal(rows.find(s => s.slug === 'pantai-pekurung')?.facebookUrl, undefined);
const redirects = readFileSync('public/_redirects', 'utf8');
for (const prefix of ['', '/zh']) assert.ok(redirects.includes(`${prefix}/camping-spots/kota-kinabalu/nuluhon-homestay-and-campsite ${prefix}/camping-spots/ranau/nuluhon-homestay-and-campsite 301`));
writeFileSync('reports/campsite-audit-2026-12-07.json', JSON.stringify(rows, null, 2));
const pending = candidateCampsites.filter(s => !newCampsites.some(n => n.name === s.name));
const unknown = rows.filter(s => s.reviewStatus === 'needs-confirmation');
const report = `# AFFT 营地核对记录 — 2026-12-07

此次保留全部 ${before.length} 条原有记录，不新增关闭标记、不删除疑似停业营地。原有 Skyhill 关闭标记保留待复核；目录显示 ${rows.filter(s => s.status !== 'closed').length} 条（包含经营状态待确认的旧条目，不代表全部已确认营业）。新增 ${newCampsites.length} 个有经营动态依据的营地。

## 优先请业主核对

| 营地 | 本次能看见的日期／证据 | 需要核对 |
|---|---|---|
| [Manoria Village](https://www.facebook.com/photo/?fbid=498648552686297) | 2024-07-02 官方公告因山泥倾泻及倒树暂停营业，直至另行通知 | 是否已重新营业？最新主页有其他内容，但本次没找到明确恢复营业公告。电话 013-209 8814；[官方关联 TikTok](https://www.tiktok.com/@manoria.village)。 |
| [River Bay Beach](https://www.facebook.com/riverbaybeachtuaran) | 主页顶部动态为 2022-02-01，内容不可见；下方为 2021 年动态 | 另有 [2025-10-10 露营活动报道](https://www.dailyexpress.com.my/interest/3039/dozen-camping-sites-for-holiday-makers/)，因此属于旧账号待更新，不能列为已停业；确认现行管理方与营位即可。 |
| [Tamaza ACV Telipok 原关联页](https://www.facebook.com/myassociate) | Adventure Cultural Village 顶部可见贴文为 2020-02-21 | 此页是否仍代表 Tamaza？目前是否接受露营？电话 013-556 6740。 |
| [Utan Paradise Jungle Camp 原关联页](https://www.facebook.com/profile.php?id=100067395911643) | 顶部可见更新为 2024-03-08，属于头像更新；页分类 Personal blog，仅 6 followers | 找到另一个 [管理方主页](https://www.facebook.com/utanparadise)，顶部为 2021-12-10；已更正网站链接。另有 [2026 年第三方介绍](https://www.thecamp.my/blogs/camping/utan-paradise-jungle-camp)，但介绍日期不证明当天营业。请致电 019-897 4641 核对。 |
| [Skyhill Kokol](https://www.facebook.com/skyhill.kokol) | 网站原有 Google 永久关闭记录；FB 仍有 2025-11-08 日落动态及 2024-06-23 露营价目置顶帖 | Google 标记与社交资料矛盾。请确认是否仍接待露营；此次没有新增关闭或移除操作。 |

以上日期是本次可见公开来源的日期，不是证明整个 FB／TikTok／IG 都已停止更新。尚未验证的 IG 或 TikTok 最新日期不填、不猜测。置顶帖、主页营业时间和网站抓取时间不作为最近经营日期。

## 已排除的“长期没更新”误判

- [Malambun Campsite](https://www.facebook.com/photo/?fbid=1113874001597777)：11 月 21 日动态明确宣传接待至 2026 年 12 月；电话 011-6451 1658。
- [Kombuutan / Hout Bush](https://www.facebook.com/permalink.php?story_fbid=pfbid0ySumTJkivUwCE8sSg2WRj79fteMtFeiZuxkEeuFPxzHR99RwCSvGE7Lu1z2B8Stwl&id=100090890064910)：2023 年置顶帖之外，有 6 月 17 日招客帖（页面省略年份，排列在 2025-10-20 贴文之前）。
- [Shalom Valley Park](https://www.facebook.com/shalomvalleypark)：11 月 29 日邀请学校假期野餐；过夜搭帐仍需另问。
- [Kokol Hobbiton Forest](https://www.facebook.com/KokolHobbiton)：11 月 15 日仍有场地视频，视频名称也写 Kokol Minoriton Forest。
- [Himbaan Gardenstay](https://www.facebook.com/himbaan)：11 月 30 日推广客房；这证明住宿宣传仍在进行，不等于确认营位开放。
- [Kalangadan 管理者主页](https://www.facebook.com/minin.gampaih)：11 月 28 日有场地动态，简介仍列管理 Kalangadan Hill Campsite 和 Minakit Retreat；具体营位需另问。

## 本次新增

${newCampsites.map(s => `- **${s.name}**：${s.zhActivityEvidence} [证据](${s.activitySourceUrl})`).join('\n')}

## 暂缓新增的候选

以下只找到介绍、较旧内容或未能读取最新动态，尚未达到此次新增所需的近期营业证据标准；没有直接放入网站，也没有判定关闭。

${pending.map(s => `- [${s.name}](${s.tiktokUrl ?? s.sourceUrl}) — ${s.location}`).join('\n')}

## 资料修正

- Nuluhon 移到 Ranau 分组；中英文旧地址有永久跳转。
- Hooga 原 FB 属于墨西哥同名商家；移除错误链接与无法确认的照片，保留营地条目。
- Pantai Pekurung 原个人贴文无法证明营地身份；移除错误链接及照片，保留条目。
- Daparak 原照片为附近山景，无法确认营位；隐藏照片，保留条目。
- 旧价格完整保存在 campsite-before-2026-12-06.json；网站统一要求按出行日期确认，避免把历史价格当成现价。
- 每条记录区分“公开来源查阅日期”和“经营动态证据”；不再对全部营地套用同一个已核实营业印象，也不宣称自动每 90 天检查。

## 其他资料待确认的原有条目

这份名单表示资料或营位安排不完整，不表示疑似停业。新旧经营日期专项检查未覆盖每个营地的三个社交平台。

${unknown.map(s => `- [${s.name}](https://afft.club${s.zhHref})${s.facebookUrl ? ` · [Facebook](${s.facebookUrl})` : s.sourceUrl ? ` · [来源](${s.sourceUrl})` : ''}`).join('\n')}

## 验证

保留原有条目和状态、唯一网址、图片文件存在、新增经营证据、地区跳转及无重复 MRC 检查通过。构建和线上验证结果以此次交付说明为准。
`;
writeFileSync('reports/campsite-owner-review-2026-12-07.md', report);
console.log(JSON.stringify({ total: rows.length, listed: rows.filter(s=>s.status!=='closed').length, added: newCampsites.length, pendingCandidates: pending.length, detailsToConfirm: unknown.length, regions:campsiteRegions.map(r=>({id:r.id,total:r.spots.length})), retainedAllExisting: true, missingImages:0 }, null, 2));

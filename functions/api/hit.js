/* 纸湖 · 访问计数（EdgeOne Makers Edge Function，路由 /api/hit）
 *
 * 只做一件事：每次页面加载把 KV 里的整数 +1，并把新值返回给页面。
 * 不记录 IP、UA、来源、阅读内容——KV 里只有一个 key，值就是那个整数。
 *
 * 部署前提：控制台 → KV 存储 → 创建命名空间 → 绑定到本项目，变量名填 zj_kv。
 * 没绑定时返回 { count: null, reason: 'kv-unbound' }，前端据此不显示这一行。
 *
 * 已知取舍：EdgeOne KV 是最终一致（边缘缓存最长 60s）且不支持原子自增，
 * 这里用「读-改-写」。同一瞬间的并发请求会互相覆盖、少记几个数；
 * 对个人站点的量级来说可以接受，换成强一致存储反而更慢更贵。
 */

const KEY = 'pv';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store, max-age=0',
    },
  });
}

export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
  if (request.method !== 'GET' && request.method !== 'POST') return json({ count: null, reason: 'method' }, 405);

  const kv = globalThis.zj_kv || (env && env.zj_kv) || null;
  if (!kv) return json({ count: null, reason: 'kv-unbound' });

  let n = 0;
  try { n = Number(await kv.get(KEY)) || 0; } catch (e) { n = 0; }

  // 直接在地址栏打开这个接口时只读不写，免得调试把数字刷上去
  if (request.headers.get('sec-fetch-dest') === 'document') return json({ count: n, reason: 'readonly' });

  const next = n + 1;
  try {
    await kv.put(KEY, String(next));
  } catch (e) {
    return json({ count: n, reason: 'write-failed' });
  }
  return json({ count: next });
}

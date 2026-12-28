export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]!));

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // GET /api/messages
    if (url.pathname === '/api/messages' && request.method === 'GET') {
      const { results } = await env.DB
        .prepare(
          `SELECT id, target, author, content, created_at
           FROM messages
           WHERE target = 'wall' AND status = 'visible'
           ORDER BY id DESC LIMIT 100`
        )
        .all();

      return json(results);
    }

    // POST /api/messages
    if (url.pathname === '/api/messages' && request.method === 'POST') {
      let body: any;
      try {
        body = await request.json();
      } catch {
        return json({ error: '请求体不是合法 JSON' }, 400);
      }

      const author = String(body.author ?? '').trim().slice(0, 24) || '匿名访客';
      const content = escapeHtml(String(body.content ?? '').trim());

      if (!content) return json({ error: '内容不能为空' }, 400);
      if (content.length > 500) return json({ error: '内容不能超过 500 字' }, 400);

      const result = await env.DB
        .prepare(`INSERT INTO messages (target, author, content) VALUES ('wall', ?, ?)`)
        .bind(author, content)
        .run();

      const row = await env.DB
        .prepare(`SELECT id, target, author, content, created_at FROM messages WHERE id = ?`)
        .bind(result.meta.last_row_id)
        .first();

      return json(row, 201);
    }

    // GET /api/comments?target=...
    if (url.pathname === '/api/comments' && request.method === 'GET') {
      const target = (url.searchParams.get('target') || '').trim();
      if (!target) return json({ error: '缺少 target 参数' }, 400);

      const { results } = await env.DB
        .prepare(
          `SELECT id, target, author, content, created_at
           FROM messages
           WHERE target = ? AND status = 'visible'
           ORDER BY id DESC LIMIT 100`
        )
        .bind(target)
        .all();

      return json(results);
    }

    // POST /api/comments
    if (url.pathname === '/api/comments' && request.method === 'POST') {
      let body: any;
      try {
        body = await request.json();
      } catch {
        return json({ error: '请求体不是合法 JSON' }, 400);
      }

      const target = String(body.target ?? '').trim();
      const author = String(body.author ?? '').trim().slice(0, 24) || '匿名访客';
      const content = escapeHtml(String(body.content ?? '').trim());

      if (!target) return json({ error: '缺少 target' }, 400);
      if (!content) return json({ error: '内容不能为空' }, 400);
      if (content.length > 500) return json({ error: '内容不能超过 500 字' }, 400);

      const result = await env.DB
        .prepare(`INSERT INTO messages (target, author, content) VALUES (?, ?, ?)`)
        .bind(target, author, content)
        .run();

      const row = await env.DB
        .prepare(`SELECT id, target, author, content, created_at FROM messages WHERE id = ?`)
        .bind(result.meta.last_row_id)
        .first();

      return json(row, 201);
    }

    // 其余请求交给静态资源
    return env.ASSETS.fetch(request);
  },
};
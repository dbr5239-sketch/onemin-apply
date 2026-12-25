// Cloudflare Pages Function: functions/go/[token].js
// HTML에 원본 이벤트 URL을 숨기고 일회용 토큰으로만 이동시켜 AI/크롤러 수집을 원천 차단합니다.
export async function onRequestGet({ params, env }) {
  const token = params.token;
  if (!token) return new Response("Invalid token", { status: 400 });
  const target = await env.LINK_MAP.get(token); // KV에 TTL 10분~24시간 토큰 저장
  if (!target) return new Response("Expired or not found", { status: 404 });
  return Response.redirect(target, 302);
}

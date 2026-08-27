export async function onRequest(context) {
  const cookie = context.request.headers.get('Cookie') || '';
  const hasAccess = cookie.split(';').some(c => c.trim() === 'cv_access=true');

  if (!hasAccess) {
    return Response.redirect(new URL('/cv', context.request.url).href, 302);
  }

  return context.env.ASSETS.fetch(context.request);
}

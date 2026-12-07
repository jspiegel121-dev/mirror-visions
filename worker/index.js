// Serves the built site from ./dist and sends www.mirrorvisions.com to the main address,
// so search engines see one site instead of two copies.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.mirrorvisions.com') {
      url.hostname = 'mirrorvisions.com';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};

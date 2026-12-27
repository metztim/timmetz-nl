// Safari and every browser on an iPhone ask for a video in parts (a Range request) and refuse to play it when the
// server sends the whole file instead. Cloudflare Pages always sends the whole file, so this cuts out the part.
export async function onRequestGet({ request, env }) {
  const headers = new Headers(request.headers);
  headers.delete('range');
  const asset = await env.ASSETS.fetch(new Request(request.url, { headers }));
  if (asset.status !== 200) return asset;
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  const out = new Headers(asset.headers);
  out.set('accept-ranges', 'bytes');
  if (!range || (!range[1] && !range[2])) return new Response(asset.body, { status: 200, headers: out });

  let body = asset.body, size = Number(asset.headers.get('content-length'));
  if (!size) { // the length is not always given: then the file is read first
    const whole = await asset.arrayBuffer();
    size = whole.byteLength;
    body = new Response(whole).body;
  }

  // "a-b", "a-" (to the end) or "-n" (the last n bytes)
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    await body.cancel();
    return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
  }
  out.set('content-range', `bytes ${start}-${end}/${size}`);
  out.set('content-length', String(end - start + 1));
  return new Response(body.pipeThrough(cut(start, end)).pipeThrough(new FixedLengthStream(end - start + 1)), { status: 206, headers: out });
}

/** Lets through the bytes from start up to and including end. */
function cut(start, end) {
  let at = 0;
  return new TransformStream({
    transform(chunk, controller) {
      const from = Math.max(0, start - at), to = Math.min(chunk.byteLength, end + 1 - at);
      if (to > from) controller.enqueue(chunk.subarray(from, to));
      at += chunk.byteLength;
      if (at > end) controller.terminate();
    },
  });
}

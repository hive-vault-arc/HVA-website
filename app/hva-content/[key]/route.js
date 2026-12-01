import content from '../../../scripts/aeo/content.cjs';

const snapshot = content.readSnapshot();

export async function GET(_request, {params}) {
  const {key} = await params;
  const item = Object.hasOwn(snapshot.responses, key) ? snapshot.responses[key] : null;
  if (!item) return new Response(null, {status: 404});
  const headers = {
    'Content-Type': item.type,
    'Cache-Control': item.noIndex ? 'no-store' : 'public, max-age=0, s-maxage=300',
  };
  if (item.noIndex) headers['X-Robots-Tag'] = 'noindex, follow';
  return new Response(item.body, {headers});
}

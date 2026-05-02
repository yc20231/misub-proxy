export const config = { runtime: 'edge' }; 
export default async function handler(req) { 
  const url = new URL(req.url).searchParams.get('url'); 
  if (!url) return new Response('Miss URL', { status: 400 }); 
  return fetch(url, { headers: { 'User-Agent': 'v2rayN/7.23' }}); 
}

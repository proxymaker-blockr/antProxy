// /api/proxy.js

export default async function handler(req, res) {
  const { url } = req.query;
  if (!url) return res.status(400).send('No URL provided');

  try {
    const fetchRes = await fetch(url, {
      headers: {
        'User-Agent': req.headers['user-agent'],
      },
    });

    const contentType = fetchRes.headers.get('content-type');
    res.setHeader('Content-Type', contentType);
    const body = await fetchRes.text();
    res.status(200).send(body);
  } catch (err) {
    res.status(500).send('Proxy error: ' + err.toString());
  }
}

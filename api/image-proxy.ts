const FILE_ID_REGEX = /^[a-zA-Z0-9_-]+$/;

const getQueryValue = (value: unknown): string => {
  if (typeof value === 'string') {
    return value;
  }
  if (Array.isArray(value) && typeof value[0] === 'string') {
    return value[0];
  }
  return '';
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const id = getQueryValue(req.query?.id).trim();
  if (!id || !FILE_ID_REGEX.test(id)) {
    return res.status(400).json({ error: 'Missing or invalid image id' });
  }

  const upstreamUrls = [
    `https://lh3.googleusercontent.com/d/${id}=w2000`,
    `https://drive.usercontent.google.com/download?id=${id}&export=view`,
    `https://drive.google.com/uc?export=view&id=${id}`,
    `https://drive.google.com/thumbnail?id=${id}&sz=w2000`,
  ];

  for (const url of upstreamUrls) {
    try {
      const upstream = await fetch(url, {
        redirect: 'follow',
        headers: {
          'user-agent': 'Mozilla/5.0 RudraDevelopersImageProxy/1.0',
        },
      });

      if (!upstream.ok) {
        continue;
      }

      const contentType = upstream.headers.get('content-type') || '';
      if (!contentType.startsWith('image/')) {
        continue;
      }

      const imageBuffer = Buffer.from(await upstream.arrayBuffer());

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
      return res.status(200).send(imageBuffer);
    } catch {
      // Try next candidate URL.
    }
  }

  return res.status(502).json({ error: 'Unable to fetch image from upstream source' });
}

import fs from 'fs';
import path from 'path';

export default async function handler(req, res) {
  const key = typeof req.query.key === 'string' ? req.query.key.trim() : '';

  // Список ключей через запятую в Vercel Environment Variables: SUB_KEYS=bunker2026,key2,key3
  const allowedKeys = new Set(
    (process.env.SUB_KEYS || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  );

  if (!key || !allowedKeys.has(key)) {
    res.status(401).setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Invalid or missing subscription key');
  }

  // Читаем конфиги из configs.txt в корне проекта
  const configsPath = path.join(process.cwd(), 'configs.txt');
  let rawConfigs = [];

  try {
    const fileContent = fs.readFileSync(configsPath, 'utf-8');
    rawConfigs = fileContent
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'));
  } catch (err) {
    res.status(500).setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Failed to read configs.txt');
  }

  const profileTitle = 'HalyavaVpn Parser 🔥';
  const announceText = [
    'HalyavaVpn ⚡️',
    '💬Канал - HalyavaVpnz',
    '🔥Лучший канал по подпискам',
  ].join('\n');

  const channelUrl = 'https://t.me/HalyavaVpnz';
  const encodedBody = Buffer.from(rawConfigs.join('\n'), 'utf-8').toString('base64');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Profile-Title', `base64:${Buffer.from(profileTitle, 'utf-8').toString('base64')}`);
  res.setHeader('Announce', `base64:${Buffer.from(announceText, 'utf-8').toString('base64')}`);
  res.setHeader('Profile-Web-Page-Url', channelUrl);
  res.setHeader('Support-Url', channelUrl);
  res.setHeader('Profile-Update-Interval', '6');
  res.setHeader(
    'Subscription-Userinfo',
    'upload=0; download=0; total=1099511627776; expire=1893456000'
  );

  return res.status(200).end(encodedBody);
}

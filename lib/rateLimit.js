const requests = new Map();

export function checkRateLimit(ip) {
  const now = Date.now();

  const lastRequest = requests.get(ip);

  if (lastRequest && now - lastRequest < 60 * 1000) {
    return false;
  }

  requests.set(ip, now);

  return true;
}
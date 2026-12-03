interface PlatformHints {
  platform?: string;
  mobile?: boolean;
  getHighEntropyValues?(hints: string[]): Promise<{ architecture?: string; bitness?: string }>;
}

export async function detectDownloadDevice(browser: Navigator) {
  const { platform, userAgent, maxTouchPoints } = browser;
  const hints = (browser as Navigator & { userAgentData?: PlatformHints }).userAgentData;
  const isMobile = hints?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)
    || (platform === 'MacIntel' && maxTouchPoints > 1);
  if (isMobile) return 'phone';

  const system = hints?.platform || platform || userAgent;
  if (/mac/i.test(system)) return 'mac';
  if (/win|linux/i.test(system)) {
    const architecture = await hints?.getHighEntropyValues?.(['architecture', 'bitness']).catch(() => undefined);
    const arm = architecture?.architecture === 'arm' || /aarch64|arm64/i.test(`${platform} ${userAgent}`);
    if (/win/i.test(system)) return arm || architecture?.bitness === '32' ? undefined : 'win';
    if (arm && (architecture?.bitness === '64' || /aarch64|arm64/i.test(`${platform} ${userAgent}`))) return 'linux-arm64';
    if (!arm && (architecture?.bitness === '64' || /x86_64|amd64/i.test(`${platform} ${userAgent}`))) return 'linux';
  }
  return undefined;
}

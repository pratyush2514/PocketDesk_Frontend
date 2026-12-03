import { base, httpsUrl } from './site';

export const downloadPage = `${base}download/`;

export const installers = [
  { route: 'win', icon: 'windows', name: 'Windows', architecture: '64-bit Intel or AMD PCs', format: 'Setup file' },
  { route: 'mac', icon: 'apple', name: 'macOS', architecture: 'Apple silicon and Intel Macs', format: 'ZIP file' },
  { route: 'linux', icon: 'linux', name: 'Linux', architecture: '64-bit Intel or AMD computers', format: 'ZIP file' },
  { route: 'linux-arm64', icon: 'linux', name: 'Linux', architecture: '64-bit ARM computers', format: 'ZIP file' },
] as const;

const downloadOrigin = import.meta.env.DEV
  ? ''
  : httpsUrl(import.meta.env.PUBLIC_POCKETDESK_DOWNLOAD_ORIGIN)?.origin ?? 'https://relay.pocketdesk.fyi';

export function installerUrl(route: typeof installers[number]['route']) {
  return `${downloadOrigin}/download/${route}`;
}

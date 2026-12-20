export type DeviceType = 'mobile' | 'tablet' | 'desktop';

export interface DeviceInfo {
  userAgent: string;
  browser: string;
  os: string;
  deviceType: DeviceType;
}

const USER_AGENT_LIMIT = 512;

const BROWSERS: [RegExp, string][] = [
  [/FBAN|FBAV|FB_IAB/, 'Facebook'],
  [/Instagram/, 'Instagram'],
  [/Edg(e|A|iOS)?\//, 'Edge'],
  [/OPR\/|Opera/, 'Opera'],
  [/SamsungBrowser/, 'Samsung Internet'],
  [/Firefox|FxiOS/, 'Firefox'],
  [/Chrome|CriOS/, 'Chrome'],
  [/Version\/[\d.]+.*Safari/, 'Safari'],
];

const SYSTEMS: [RegExp, string][] = [
  [/Windows Phone/, 'Windows Phone'],
  [/Windows/, 'Windows'],
  [/iPhone|iPad|iPod/, 'iOS'],
  [/Macintosh|Mac OS X/, 'macOS'],
  [/CrOS/, 'ChromeOS'],
  [/Android/, 'Android'],
  [/Linux/, 'Linux'],
];

function match(rules: [RegExp, string][], userAgent: string): string {
  return rules.find(([pattern]) => pattern.test(userAgent))?.[1] ?? 'Other';
}

function deviceType(userAgent: string): DeviceType {
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) return 'tablet';
  if (/Mobi|iPhone|iPod|Windows Phone/i.test(userAgent)) return 'mobile';
  return 'desktop';
}

export function parseUserAgent(userAgent: string): DeviceInfo {
  return {
    userAgent: userAgent.slice(0, USER_AGENT_LIMIT),
    browser: match(BROWSERS, userAgent),
    os: match(SYSTEMS, userAgent),
    deviceType: deviceType(userAgent),
  };
}

import { UAParser } from "ua-parser-js";

export function parseUserAgent(uaString = "") {
  const lower = uaString.toLowerCase();
  if (/bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|linkedinbot/i.test(lower)) {
    return { browser: "Bot", os: "Bot", deviceType: "bot" };
  }

  const parser = new UAParser(uaString);
  const browser = parser.getBrowser();
  const os = parser.getOS();
  const device = parser.getDevice();

  let deviceType = "desktop";
  if (device.type === "mobile") deviceType = "mobile";
  else if (device.type === "tablet") deviceType = "tablet";
  else if (!uaString) deviceType = "unknown";

  return {
    browser: browser.name ? `${browser.name}${browser.major ? ` ${browser.major}` : ""}` : "Unknown",
    os: os.name ? `${os.name}${os.version ? ` ${os.version}` : ""}` : "Unknown",
    deviceType,
  };
}

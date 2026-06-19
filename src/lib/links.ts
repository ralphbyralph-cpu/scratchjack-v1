import * as WebBrowser from 'expo-web-browser';

/** Open an external URL in the in-app browser (Subscribe, Visit site, video/post cards). */
export function openURL(url: string) {
  WebBrowser.openBrowserAsync(url).catch(() => {});
}

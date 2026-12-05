/** Asset pointers are local on Lovable, absolute on the standalone Hostinger site. */
export function assetUrl(url: string) {
  if (!url.startsWith('/__l5e/')) return url;
  const host = window.location.hostname;
  return host === 'localhost' || host.endsWith('.lovable.app') || host.endsWith('.lovableproject.com')
    ? url : `https://website-rocket-launch.lovable.app${url}`;
}

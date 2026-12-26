export function safeGetStorage(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Ignore SecurityError in private mode / sandboxed iframe / file://
  }
  return null;
}

export function safeSetStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore SecurityError
  }
}

export function safeCopyText(text: string): void {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {
        fallbackCopyText(text);
      });
      return;
    }
    fallbackCopyText(text);
  } catch {
    fallbackCopyText(text);
  }
}

function fallbackCopyText(text: string): void {
  try {
    if (typeof document === 'undefined') return;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  } catch {
    // Ignore fallback copy errors
  }
}

export function safeGetShareUrl(fallback = 'https://carhub54.ru/'): string {
  try {
    if (typeof window === 'undefined' || !window.location) {
      return fallback;
    }
    const { protocol, href } = window.location;
    if (protocol !== 'http:' && protocol !== 'https:') {
      return fallback;
    }
    const clean = href.split('#')[0];
    // Prevent QRCode RangeError on excessively long URLs
    if (!clean || clean.length > 240) {
      return fallback;
    }
    return clean;
  } catch {
    return fallback;
  }
}

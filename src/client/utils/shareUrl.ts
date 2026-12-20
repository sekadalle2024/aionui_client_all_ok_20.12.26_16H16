const CUSTOM_PUBLIC_SHARE_BASE_KEY = 'eaudit_public_share_base_url';

export function isAiStudioDevPreviewOrigin(origin: string = window.location.origin): boolean {
  try {
    const parsed = new URL(origin);
    return /^ais-dev-/i.test(parsed.hostname);
  } catch {
    return false;
  }
}

export function normalizeBaseUrl(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin;
  } catch {
    return '';
  }
}

export function getSavedPublicShareBaseUrl(): string {
  try {
    return normalizeBaseUrl(localStorage.getItem(CUSTOM_PUBLIC_SHARE_BASE_KEY) || '');
  } catch {
    return '';
  }
}

export function savePublicShareBaseUrl(url: string): string {
  const cleaned = normalizeBaseUrl(url);
  try {
    if (cleaned) {
      localStorage.setItem(CUSTOM_PUBLIC_SHARE_BASE_KEY, cleaned);
    } else {
      localStorage.removeItem(CUSTOM_PUBLIC_SHARE_BASE_KEY);
    }
  } catch {
    // ignore storage errors
  }
  return cleaned;
}

export function resolveEffectiveShareOrigin(customOverride?: string): string {
  const overrideClean = normalizeBaseUrl(customOverride || '');
  if (overrideClean) return overrideClean;

  const saved = getSavedPublicShareBaseUrl();
  if (saved) return saved;

  return typeof window !== 'undefined' ? window.location.origin : '';
}

export function buildMissionShareUrl(shareToken: string, customOverride?: string): string {
  const base = resolveEffectiveShareOrigin(customOverride);
  return `${base}/?share=${encodeURIComponent(shareToken)}`;
}

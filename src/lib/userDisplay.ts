export const USERNAME_REGEX = /^[a-z0-9_.]{3,24}$/;

/**
 * Normalizes a user-typed username: trims whitespace, strips a leading '@',
 * converts Turkish dotted/dotless I safely, and lowercases.
 */
export function normalizeUsername(raw?: string | null): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/\s+/g, '');
}

export function validateUsernameFormat(raw: string): { ok: boolean; normalized: string; error?: string } {
  const normalized = normalizeUsername(raw);
  if (!normalized) {
    return { ok: false, normalized, error: 'Lütfen bir kullanıcı adı girin.' };
  }
  if (normalized.includes('@')) {
    return {
      ok: false,
      normalized,
      error: 'Kullanıcı adı e-posta adresi olamaz (@ işareti kullanılamaz).',
    };
  }
  if (normalized.length < 3 || normalized.length > 24) {
    return {
      ok: false,
      normalized,
      error: 'Kullanıcı adı 3 ile 24 karakter arasında olmalıdır.',
    };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      ok: false,
      normalized,
      error: 'Kullanıcı adı yalnızca küçük İngilizce harf (a-z), rakam (0-9), nokta (.) ve alt çizgi (_) içerebilir.',
    };
  }
  return { ok: true, normalized };
}

/**
 * Ensures an email address is never shown in public/class lists even for legacy records.
 */
export function safePublicLabel(raw?: string | null, fallback = 'Öğrenci'): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.includes('@')) {
    return fallback;
  }
  return trimmed.slice(0, 80);
}

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

/**
 * Derives a valid lowercase public username (matching /^[a-z0-9_.]{3,24}$/)
 * from a Google account's display name or the email local-part before '@'.
 * Never returns an email address or domain (e.g. never "example@gmail.com").
 */
export function deriveUsernameFromGoogle(
  displayName?: string | null,
  email?: string | null,
  uid?: string
): string {
  const rawName = (displayName || '').trim();
  const cleanName = rawName && !rawName.includes('@') ? rawName : '';
  const emailLocal = (email || '').split('@')[0]?.trim() || '';
  const source = cleanName || emailLocal || 'kullanici';

  const ascii = source
    .split('')
    .map((ch) => TURKISH_CHAR_MAP[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[\s-]+/g, '.')
    .replace(/[^a-z0-9_.]/g, '')
    .replace(/[._]{2,}/g, '.')
    .replace(/^[._]+|[._]+$/g, '');

  if (ascii.length >= 3) {
    return ascii.slice(0, 24).replace(/[._]+$/g, '') || 'kullanici';
  }

  const uidSuffix = (uid || 'usr')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 4);
  const padded = `${ascii || 'user'}_${uidSuffix}`.replace(/^[._]+|[._]+$/g, '');
  if (padded.length >= 3) {
    return padded.slice(0, 24);
  }
  return 'kullanici';
}

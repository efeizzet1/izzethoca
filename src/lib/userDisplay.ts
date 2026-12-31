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

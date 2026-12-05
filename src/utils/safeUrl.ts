/**
 * Validates externally supplied URLs to prevent unsafe schemes (e.g. javascript:, data:).
 */
export function getSafeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeMailtoUrl(email: string, subject?: string, body?: string): string {
  const cleanEmail = email.trim();
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${encodeURIComponent(cleanEmail)}${query ? `?${query}` : ''}`;
}

// HTTP client for the Sanae3y Pro API (see server/).
//
// Base URL resolution:
//  - EXPO_PUBLIC_API_URL when set (recommended for a physical device:
//    EXPO_PUBLIC_API_URL=http://<your-computer-ip>:4000 npx expo start)
//  - http://localhost:4000 otherwise (web preview / iOS simulator).

const DEFAULT_BASE_URL = 'http://localhost:4000';

export function apiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL;
  return (fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_BASE_URL).replace(/\/+$/, '');
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  options: { method?: string; body?: unknown; token?: string | null } = {},
): Promise<T> {
  const { method = 'GET', body, token } = options;
  let res: Response;
  try {
    res = await fetch(`${apiBaseUrl()}/api${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('تعذر الاتصال بالخادم. تأكد أن الـ API يعمل.', 0);
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new ApiError(data.error || 'حدث خطأ غير متوقع.', res.status);
  }
  return data;
}

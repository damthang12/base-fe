import { useAuthStore } from '@/store/useAuthStore';
import config from '@/config';

// Global refresh token promise to prevent multiple simultaneous refresh attempts
let refreshPromise: Promise<string | null> | null = null;

export async function apiClient(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  // Add base URL if not already present
  const fullUrl = url.startsWith('http') ? url : `${config.API_BASE_URL}${url}`;
  const { token, refreshToken, setToken, setRefreshToken, setExpiredAt } =
    useAuthStore.getState();

  // Helper function to refresh token
  const refreshTokenIfNeeded = async (): Promise<string | null> => {
    if (refreshPromise) {
      return refreshPromise;
    }

    if (!refreshToken) {
      return null;
    }

    refreshPromise = (async () => {
      try {
        console.log('🔄 Refreshing token due to 401/403...');
        const res = await fetch(`${config.API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            refreshToken: refreshToken,
          }),
        });

        if (!res.ok) {
          throw new Error('Failed to refresh token');
        }

        const rsJson = await res.json();
        const {
          accessToken,
          refreshToken: newRefreshToken,
          expiredAt,
        } = rsJson;

        setToken(accessToken);
        setRefreshToken(newRefreshToken);
        setExpiredAt(expiredAt);

        console.log('✅ Token refreshed successfully');
        return accessToken;
      } catch (error) {
        console.error('❌ Failed to refresh token:', error);
        // Clear tokens on refresh failure
        setToken(null);
        setRefreshToken(null);
        setExpiredAt(null);
        return null;
      } finally {
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  };

  // Make initial request
  const makeRequest = async (authToken: string | null): Promise<Response> => {
    const headers = {
      'Content-Type': 'application/json',
      ...(authToken && { Authorization: `Bearer ${authToken}` }),
      ...options.headers,
    };

    return fetch(fullUrl, {
      ...options,
      headers,
    });
  };

  // First attempt with current token
  let response = await makeRequest(token);

  // If 401/403, try to refresh token and retry
  if ((response.status === 401 || response.status === 403) && refreshToken) {
    console.log('🔄 Received 401/403, attempting token refresh...');
    const newToken = await refreshTokenIfNeeded();

    if (newToken) {
      // Retry with new token
      response = await makeRequest(newToken);
    }
  }

  return response;
}

// Convenience methods
export const apiGet = (url: string, options?: RequestInit) =>
  apiClient(url, { ...options, method: 'GET' });

export const apiPost = <T = unknown>(
  url: string,
  data?: T,
  options?: RequestInit
) =>
  apiClient(url, {
    ...options,
    method: 'POST',
    body: data !== undefined ? JSON.stringify(data) : undefined,
  });

export const apiPut = <T = unknown>(
  url: string,
  data?: T,
  options?: RequestInit
) =>
  apiClient(url, {
    ...options,
    method: 'PUT',
    body: data !== undefined ? JSON.stringify(data) : undefined,
  });

export const apiDelete = (url: string, options?: RequestInit) =>
  apiClient(url, { ...options, method: 'DELETE' });

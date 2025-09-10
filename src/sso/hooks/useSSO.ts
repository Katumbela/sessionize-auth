import { useState, useCallback, useEffect } from 'react';
import { SSOManager } from '../SSOManager';
import { SSOProvider, SSOUser, SSOAuthResult } from '../types';

/**
 * Hook for SSO functionality
 */
export function useSSO(ssoManager: SSOManager) {
  const [providers, setProviders] = useState<SSOProvider[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setProviders(ssoManager.getProviders());
  }, [ssoManager]);

  /**
   * Initiate SSO login with a provider
   */
  const loginWithProvider = useCallback(async (
    providerId: string, 
    returnTo?: string,
    popupMode: boolean = false
  ): Promise<SSOAuthResult> => {
    setIsLoading(true);
    setError(null);

    try {
      const authUrl = ssoManager.generateAuthUrl(providerId, returnTo);

      if (popupMode) {
        return new Promise((resolve) => {
          const popup = window.open(
            authUrl,
            'sso-login',
            `width=500,height=600,scrollbars=yes,resizable=yes`
          );

          if (!popup) {
            setError('Failed to open popup window');
            setIsLoading(false);
            resolve({
              success: false,
              error: 'Failed to open popup window',
              provider: providerId
            });
            return;
          }

          // Listen for popup close
          const checkClosed = setInterval(() => {
            if (popup.closed) {
              clearInterval(checkClosed);
              setIsLoading(false);
              resolve({
                success: false,
                error: 'Popup closed by user',
                provider: providerId
              });
            }
          }, 1000);

          // Listen for messages from popup
          const messageHandler = (event: MessageEvent) => {
            if (event.origin !== window.location.origin) return;

            if (event.data.type === 'SSO_SUCCESS') {
              clearInterval(checkClosed);
              popup.close();
              window.removeEventListener('message', messageHandler);
              setIsLoading(false);
              resolve(event.data.result);
            } else if (event.data.type === 'SSO_ERROR') {
              clearInterval(checkClosed);
              popup.close();
              window.removeEventListener('message', messageHandler);
              setIsLoading(false);
              resolve(event.data.result);
            }
          };

          window.addEventListener('message', messageHandler);
        });
      } else {
        // Redirect mode
        window.location.href = authUrl;
        return {
          success: true,
          provider: providerId
        };
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setIsLoading(false);
      return {
        success: false,
        error: errorMessage,
        provider: providerId
      };
    }
  }, [ssoManager]);

  /**
   * Handle OAuth callback
   */
  const handleCallback = useCallback(async (
    providerId: string,
    code: string,
    state: string
  ): Promise<SSOAuthResult> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await ssoManager.handleCallback(providerId, code, state);
      setIsLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setIsLoading(false);
      return {
        success: false,
        error: errorMessage,
        provider: providerId
      };
    }
  }, [ssoManager]);

  /**
   * Refresh access token
   */
  const refreshToken = useCallback(async (
    providerId: string,
    refreshToken: string
  ): Promise<{ accessToken: string; expiresIn?: number }> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await ssoManager.refreshToken(providerId, refreshToken);
      setIsLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setIsLoading(false);
      throw err;
    }
  }, [ssoManager]);

  /**
   * Get user info
   */
  const getUserInfo = useCallback(async (
    providerId: string,
    accessToken: string
  ): Promise<SSOUser> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await ssoManager.getUserInfo(providerId, accessToken);
      setIsLoading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      setIsLoading(false);
      throw err;
    }
  }, [ssoManager]);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    providers,
    isLoading,
    error,
    loginWithProvider,
    handleCallback,
    refreshToken,
    getUserInfo,
    clearError
  };
}

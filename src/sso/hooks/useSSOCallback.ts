import { useEffect, useState } from 'react';
import { useSSO } from './useSSO';
import { SSOManager } from '../SSOManager';
import { SSOAuthResult } from '../types';

/**
 * Hook for handling SSO callback
 */
export function useSSOCallback(ssoManager: SSOManager) {
  const { handleCallback } = useSSO(ssoManager);
  const [result, setResult] = useState<SSOAuthResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const processCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const state = urlParams.get('state');
      const error = urlParams.get('error');
      const provider = urlParams.get('provider');

      if (error) {
        setResult({
          success: false,
          error: `OAuth error: ${error}`,
          provider: provider || undefined
        });
        return;
      }

      if (!code || !state || !provider) {
        return;
      }

      setIsProcessing(true);

      try {
        const authResult = await handleCallback(provider, code, state);
        setResult(authResult);

        // If this is in a popup, send result to parent window
        if (window.opener) {
          if (authResult.success) {
            window.opener.postMessage({
              type: 'SSO_SUCCESS',
              result: authResult
            }, window.location.origin);
          } else {
            window.opener.postMessage({
              type: 'SSO_ERROR',
              result: authResult
            }, window.location.origin);
          }
          window.close();
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        setResult({
          success: false,
          error: errorMessage,
          provider: provider
        });

        if (window.opener) {
          window.opener.postMessage({
            type: 'SSO_ERROR',
            result: {
              success: false,
              error: errorMessage,
              provider: provider
            }
          }, window.location.origin);
          window.close();
        }
      } finally {
        setIsProcessing(false);
      }
    };

    processCallback();
  }, [handleCallback]);

  return {
    result,
    isProcessing
  };
}

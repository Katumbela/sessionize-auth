import React from 'react';
import { useSSOCallback } from '../hooks/useSSOCallback';
import { SSOManager } from '../SSOManager';

interface SSOCallbackProps {
  ssoManager: SSOManager;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  loadingComponent?: React.ReactNode;
  errorComponent?: (error: string) => React.ReactNode;
  successComponent?: (result: any) => React.ReactNode;
}

/**
 * SSO Callback Handler Component
 */
export const SSOCallback: React.FC<SSOCallbackProps> = ({
  ssoManager,
  onSuccess,
  onError,
  loadingComponent,
  errorComponent,
  successComponent
}) => {
  const { result, isProcessing } = useSSOCallback(ssoManager);

  React.useEffect(() => {
    if (result) {
      if (result.success) {
        onSuccess?.(result);
      } else {
        onError?.(result.error || 'Unknown error occurred');
      }
    }
  }, [result, onSuccess, onError]);

  if (isProcessing) {
    return (
      <>
        {loadingComponent || (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            textAlign: 'center'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: '16px'
            }} />
            <h3>Processing SSO Login...</h3>
            <p>Please wait while we complete your authentication.</p>
          </div>
        )}
      </>
    );
  }

  if (result) {
    if (result.success) {
      return (
        <>
          {successComponent ? successComponent(result) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#4CAF50',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <span style={{ color: 'white', fontSize: '24px' }}>✓</span>
              </div>
              <h3>Login Successful!</h3>
              <p>Welcome, {result.user?.name}!</p>
            </div>
          )}
        </>
      );
    } else {
      return (
        <>
          {errorComponent ? errorComponent(result.error || 'Unknown error') : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                backgroundColor: '#f44336',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <span style={{ color: 'white', fontSize: '24px' }}>✗</span>
              </div>
              <h3>Login Failed</h3>
              <p>{result.error}</p>
            </div>
          )}
        </>
      );
    }
  }

  return null;
};

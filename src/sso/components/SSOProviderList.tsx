import React from 'react';
import { SSOButton } from './SSOButton';
import { SSOProvider } from '../types';

interface SSOProviderListProps {
  providers: SSOProvider[];
  onProviderLogin: (providerId: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  showLabels?: boolean;
  layout?: 'vertical' | 'horizontal' | 'grid';
}

/**
 * SSO Provider List Component
 */
export const SSOProviderList: React.FC<SSOProviderListProps> = ({
  providers,
  onProviderLogin,
  isLoading = false,
  disabled = false,
  className = '',
  style = {},
  showLabels = true,
  layout = 'vertical'
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: layout === 'horizontal' ? 'row' : 'column',
    gap: '12px',
    alignItems: 'stretch',
    ...(layout === 'grid' && {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '12px'
    }),
    ...style
  };

  if (providers.length === 0) {
    return (
      <div className={`sso-provider-list sso-provider-list--empty ${className}`}>
        <p style={{ textAlign: 'center', color: '#666' }}>
          No SSO providers configured
        </p>
      </div>
    );
  }

  return (
    <div 
      className={`sso-provider-list sso-provider-list--${layout} ${className}`}
      style={containerStyle}
    >
      {showLabels && (
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '16px',
          color: '#666',
          fontSize: '14px'
        }}>
          Or continue with
        </div>
      )}
      
      {providers.map((provider) => (
        <SSOButton
          key={provider.id}
          provider={provider}
          onLogin={onProviderLogin}
          isLoading={isLoading}
          disabled={disabled}
        />
      ))}
    </div>
  );
};

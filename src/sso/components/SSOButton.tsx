import React from 'react';
import { SSOProvider } from '../types';

interface SSOButtonProps {
  provider: SSOProvider;
  onLogin: (providerId: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * SSO Login Button Component
 */
export const SSOButton: React.FC<SSOButtonProps> = ({
  provider,
  onLogin,
  isLoading = false,
  disabled = false,
  className = '',
  style = {}
}) => {
  const handleClick = () => {
    if (!isLoading && !disabled) {
      onLogin(provider.id);
    }
  };

  const buttonStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: provider.color || '#000',
    color: 'white',
    fontSize: '16px',
    fontWeight: '500',
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    opacity: disabled || isLoading ? 0.6 : 1,
    transition: 'all 0.2s ease',
    minWidth: '200px',
    ...style
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`sso-button sso-button--${provider.id} ${className}`}
      style={buttonStyle}
    >
      {provider.icon && (
        <img
          src={provider.icon}
          alt={`${provider.name} icon`}
          style={{
            width: '20px',
            height: '20px',
            borderRadius: '4px'
          }}
        />
      )}
      <span>
        {isLoading ? 'Signing in...' : `Continue with ${provider.name}`}
      </span>
    </button>
  );
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SSOButton = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/**
 * SSO Login Button Component
 */
const SSOButton = ({ provider, onLogin, isLoading = false, disabled = false, className = '', style = {} }) => {
    const handleClick = () => {
        if (!isLoading && !disabled) {
            onLogin(provider.id);
        }
    };
    const buttonStyle = Object.assign({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '12px 24px', border: 'none', borderRadius: '8px', backgroundColor: provider.color || '#000', color: 'white', fontSize: '16px', fontWeight: '500', cursor: disabled || isLoading ? 'not-allowed' : 'pointer', opacity: disabled || isLoading ? 0.6 : 1, transition: 'all 0.2s ease', minWidth: '200px' }, style);
    return ((0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: handleClick, disabled: disabled || isLoading, className: `sso-button sso-button--${provider.id} ${className}`, style: buttonStyle, children: [provider.icon && ((0, jsx_runtime_1.jsx)("img", { src: provider.icon, alt: `${provider.name} icon`, style: {
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px'
                } })), (0, jsx_runtime_1.jsx)("span", { children: isLoading ? 'Signing in...' : `Continue with ${provider.name}` })] }));
};
exports.SSOButton = SSOButton;

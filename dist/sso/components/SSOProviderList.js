"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SSOProviderList = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const SSOButton_1 = require("./SSOButton");
/**
 * SSO Provider List Component
 */
const SSOProviderList = ({ providers, onProviderLogin, isLoading = false, disabled = false, className = '', style = {}, showLabels = true, layout = 'vertical' }) => {
    const containerStyle = Object.assign(Object.assign({ display: 'flex', flexDirection: layout === 'horizontal' ? 'row' : 'column', gap: '12px', alignItems: 'stretch' }, (layout === 'grid' && {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '12px'
    })), style);
    if (providers.length === 0) {
        return ((0, jsx_runtime_1.jsx)("div", { className: `sso-provider-list sso-provider-list--empty ${className}`, children: (0, jsx_runtime_1.jsx)("p", { style: { textAlign: 'center', color: '#666' }, children: "No SSO providers configured" }) }));
    }
    return ((0, jsx_runtime_1.jsxs)("div", { className: `sso-provider-list sso-provider-list--${layout} ${className}`, style: containerStyle, children: [showLabels && ((0, jsx_runtime_1.jsx)("div", { style: {
                    textAlign: 'center',
                    marginBottom: '16px',
                    color: '#666',
                    fontSize: '14px'
                }, children: "Or continue with" })), providers.map((provider) => ((0, jsx_runtime_1.jsx)(SSOButton_1.SSOButton, { provider: provider, onLogin: onProviderLogin, isLoading: isLoading, disabled: disabled }, provider.id)))] }));
};
exports.SSOProviderList = SSOProviderList;

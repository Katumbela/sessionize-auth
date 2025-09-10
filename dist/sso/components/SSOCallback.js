"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SSOCallback = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const useSSOCallback_1 = require("../hooks/useSSOCallback");
/**
 * SSO Callback Handler Component
 */
const SSOCallback = ({ ssoManager, onSuccess, onError, loadingComponent, errorComponent, successComponent }) => {
    var _a;
    const { result, isProcessing } = (0, useSSOCallback_1.useSSOCallback)(ssoManager);
    react_1.default.useEffect(() => {
        if (result) {
            if (result.success) {
                onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(result);
            }
            else {
                onError === null || onError === void 0 ? void 0 : onError(result.error || 'Unknown error occurred');
            }
        }
    }, [result, onSuccess, onError]);
    if (isProcessing) {
        return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: loadingComponent || ((0, jsx_runtime_1.jsxs)("div", { style: {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '40px',
                    textAlign: 'center'
                }, children: [(0, jsx_runtime_1.jsx)("div", { style: {
                            width: '40px',
                            height: '40px',
                            border: '4px solid #f3f3f3',
                            borderTop: '4px solid #3498db',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                            marginBottom: '16px'
                        } }), (0, jsx_runtime_1.jsx)("h3", { children: "Processing SSO Login..." }), (0, jsx_runtime_1.jsx)("p", { children: "Please wait while we complete your authentication." })] })) }));
    }
    if (result) {
        if (result.success) {
            return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: successComponent ? successComponent(result) : ((0, jsx_runtime_1.jsxs)("div", { style: {
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '40px',
                        textAlign: 'center'
                    }, children: [(0, jsx_runtime_1.jsx)("div", { style: {
                                width: '60px',
                                height: '60px',
                                backgroundColor: '#4CAF50',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '16px'
                            }, children: (0, jsx_runtime_1.jsx)("span", { style: { color: 'white', fontSize: '24px' }, children: "\u2713" }) }), (0, jsx_runtime_1.jsx)("h3", { children: "Login Successful!" }), (0, jsx_runtime_1.jsxs)("p", { children: ["Welcome, ", (_a = result.user) === null || _a === void 0 ? void 0 : _a.name, "!"] })] })) }));
        }
        else {
            return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: errorComponent ? errorComponent(result.error || 'Unknown error') : ((0, jsx_runtime_1.jsxs)("div", { style: {
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '40px',
                        textAlign: 'center'
                    }, children: [(0, jsx_runtime_1.jsx)("div", { style: {
                                width: '60px',
                                height: '60px',
                                backgroundColor: '#f44336',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '16px'
                            }, children: (0, jsx_runtime_1.jsx)("span", { style: { color: 'white', fontSize: '24px' }, children: "\u2717" }) }), (0, jsx_runtime_1.jsx)("h3", { children: "Login Failed" }), (0, jsx_runtime_1.jsx)("p", { children: result.error })] })) }));
        }
    }
    return null;
};
exports.SSOCallback = SSOCallback;

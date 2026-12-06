export const privateDesignPreview = import.meta.env.MODE === 'staging' && ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname);

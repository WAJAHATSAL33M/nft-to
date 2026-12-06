// Enable reference fixtures only for localhost or an explicitly configured, access-protected staging build.
// This flag does not provide access control; staging authentication must be enforced by the host.
export const privateDesignPreview = ['localhost','127.0.0.1','[::1]'].includes(window.location.hostname) || import.meta.env.MODE === 'staging';

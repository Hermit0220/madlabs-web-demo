/** Build-time switch. Shows the full site by default; set VITE_SHOW_FULL_SITE=false to show the coming soon page. */
export const SHOW_FULL_SITE = import.meta.env.VITE_SHOW_FULL_SITE !== 'false';

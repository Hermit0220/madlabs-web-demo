/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHOW_FULL_SITE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

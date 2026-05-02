/// <reference types="vite/client" />

declare const __WHATSAPP_AGENT_PHONE__: string;

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_PHONE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

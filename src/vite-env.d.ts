/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TMDB_TOKEN: string;
  // тут можна додавати інші змінні середовища
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

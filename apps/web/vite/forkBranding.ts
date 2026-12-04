import { forkIdentity } from "@t3tools/shared/forkIdentity";
import type { Plugin } from "vite-plus";

// Upstream's mobile app and repository keep their own name.
const PRODUCT_NAME = /(?<!Enjoying |helps )T3 Code(?! on your phone| app for iPhone)/g;

/**
 * Puts the fork's name in upstream's UI copy. `<T>` and `gt` are hashed before this runs, so their
 * translations still match; `msg()` hashes at runtime and falls back to English.
 */
export function forkBrandingPlugin(): Plugin {
  const rename = (text: string) => text.replace(PRODUCT_NAME, forkIdentity.name);
  return {
    name: "paperwrite:fork-branding",
    renderChunk: (code) => ({ code: rename(code), map: null }),
    transformIndexHtml: rename,
  };
}

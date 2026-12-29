/**
 * The one way this site loads `<model-viewer>`. Resolves true when the element
 * is registered and safe to mount, false when the picture has to stay: this
 * browser cannot start WebGL, or the library did not load.
 *
 * The Thridify viewer runtime (mviewer.js, loaded by the live embeds) bundles
 * and registers model-viewer itself, and two copies on one page break whichever
 * comes last. So when that runtime is on the page, wait for ITS definition;
 * only import @google/model-viewer on pages without it.
 */

import { canRenderWebGL } from '@/lib/webgl-support';

export async function loadModelViewer(): Promise<boolean> {
  if (!canRenderWebGL()) return false;
  if (customElements.get('model-viewer')) return true;
  if (document.querySelector('script[data-thridify-mviewer]')) {
    await customElements.whenDefined('model-viewer');
    return true;
  }
  try {
    await import('@google/model-viewer');
  } catch {
    // The Thridify runtime may have registered it while ours was loading.
  }
  return !!customElements.get('model-viewer');
}

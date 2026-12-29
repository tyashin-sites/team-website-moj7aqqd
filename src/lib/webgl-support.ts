/**
 * Can this browser start the WebGL context `<model-viewer>` needs?
 *
 * Ask BEFORE putting a `<model-viewer>` on the page. Without a context it has
 * no renderer, so its camera and AR code throw ("reading 'isPresenting'"), and
 * it still fires `load`, which fades our picture out over an empty box
 * (aapastech/tyashin-platform#251).
 *
 * WebGL 2 only, with the attributes model-viewer asks for: its three.js has no
 * WebGL 1 path. Asked once per page, because each try uses one of the few
 * contexts a page may hold; that context is given straight back.
 *
 * No imports on purpose: tests/webgl-support.test.mjs runs this directly.
 */

type CanvasSource = Pick<Document, 'createElement'>;

const CONTEXT_ATTRIBUTES: WebGLContextAttributes = {
  alpha: true,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
};

export function probeWebGL(doc: CanvasSource): boolean {
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = doc.createElement('canvas').getContext('webgl2', CONTEXT_ATTRIBUTES);
  } catch {
    // Some browsers throw instead of returning null when WebGL is blocked.
  }
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return gl !== null;
}

let verdict: boolean | undefined;

/** The page's one answer. Browser only. */
export function canRenderWebGL(): boolean {
  verdict ??= probeWebGL(document);
  return verdict;
}

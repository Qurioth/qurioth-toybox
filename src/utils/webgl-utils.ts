let supported: boolean | undefined;

/**
 * WebGL2 で描画できるか。使えない環境で Paper Shaders を描くと例外になるため、先に確かめる。
 * 確認用のコンテキストを何度も作らないよう、結果を覚えておく。
 */
export const supportsWebGl2 = (): boolean => {
  if (supported === undefined) {
    if (typeof WebGL2RenderingContext === "undefined") {
      supported = false;
    } else {
      const context = document.createElement("canvas").getContext("webgl2");
      supported = context !== null;
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }

  return supported;
};

const flow = ["hva-satin-midnight-1.webp", "hva-satin-midnight-2.webp", "hva-satin-midnight-3.webp", "hva-satin-midnight-4.webp"];

// Midnight navy and gold H.V.A artwork in the animated ribbon cycle.
export const ribbonGallery = {
  left: [...flow, ...flow],
  right: [flow[2], flow[3], flow[0], flow[1], flow[3], flow[2], flow[1], flow[0]],
} satisfies Record<"left" | "right", string[]>;

export const ribbonTextures = [...new Set([...ribbonGallery.left, ...ribbonGallery.right])];
export const ribbonTextureUrl = (file: string) => "/media/" + file;

// Both ribbons share decoded images and start together after the complete set is ready.
let textures: Promise<Map<string, HTMLImageElement>> | undefined;
export function loadRibbonTextures() {
  if (!textures) {
    textures = Promise.all(ribbonTextures.map(file => new Promise<[string, HTMLImageElement]>((resolve, reject) => {
      const image = new Image();
      image.onload = () => { void image.decode().then(() => resolve([file, image]), reject); };
      image.onerror = () => reject(new Error("Unable to load ribbon texture " + file));
      image.src = ribbonTextureUrl(file);
    }))).then(entries => new Map(entries)).catch(error => { textures = undefined; throw error; });
  }
  return textures;
}

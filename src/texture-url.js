export function imageUrl(key) {
  const suffix = key === "ring" ? ".png" : ".webp";
  return "assets/textures/" + key + suffix;
}

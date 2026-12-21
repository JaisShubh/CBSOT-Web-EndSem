const webpFiles = new Set(__WEBP_FILES__)

export function imagePath(filename) {
  const webp = filename.replace(/\.(png|jpg)$/, '.webp')
  const basename = webp.split('/').pop()

  if (webpFiles.has(webp)) return './images/' + webp
  if (webpFiles.has(basename)) return './images/' + basename
  return './images/' + filename
}

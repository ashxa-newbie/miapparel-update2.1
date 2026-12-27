/** Perkecil foto di browser supaya muat disimpan di Firestore (batas 1 MB per artikel). */
export async function compressImage(file: File, maxWidth: number, maxChars: number) {
  const bitmap = await createImageBitmap(file);
  let width = Math.min(maxWidth, bitmap.width);
  for (;;) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.round((bitmap.height * width) / bitmap.width);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', 0.75);
    if (url.length < maxChars || width < 400) return url;
    width = Math.round(width * 0.8);
  }
}

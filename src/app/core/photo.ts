/** Cuts the middle square out of a picture and makes it small, so it can be kept with the record. */
export async function squarePhoto(file: File, size: number): Promise<string> {
  const img = await createImageBitmap(file), s = Math.min(img.width, img.height), cv = document.createElement('canvas'); cv.width = cv.height = size;
  const g = cv.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); // Clear parts would turn black in a JPEG
  g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size); img.close(); return cv.toDataURL('image/jpeg', 0.85);
}

function detectFaceColors() {
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const colors = [];

  const stepX = canvas.width / 3;
  const stepY = canvas.height / 3;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {

      let r = 0, g = 0, b = 0, count = 0;

      for (let y = row * stepY; y < (row + 1) * stepY; y += 4) {
        for (let x = col * stepX; x < (col + 1) * stepX; x += 4) {
          const i = (y * canvas.width + x) * 4;
          r += img[i];
          g += img[i + 1];
          b += img[i + 2];
          count++;
        }
      }

      r /= count; g /= count; b /= count;
      colors.push(classifyColor(r, g, b));
    }
  }
  return colors;
}

function classifyColor(r, g, b) {
  if (r > 200 && g > 200 && b > 200) return "W";
  if (r > 200 && g < 100) return "R";
  if (r > 200 && g > 120) return "O";
  if (g > r && g > b) return "G";
  if (b > r && b > g) return "B";
  return "Y";
}

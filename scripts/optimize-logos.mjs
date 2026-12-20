import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const inputDir = "public/images/bands";
const outputDir = "public/images/bands-optimized";

fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(inputDir);

for (const file of files) {
  const extension = path.extname(file).toLowerCase();

  if (![".png", ".jpg", ".jpeg"].includes(extension)) {
    continue;
  }

  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, `${path.parse(file).name}.webp`);

  try {
    await sharp(inputPath)
      .resize({
        width: 600,
        height: 400,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 6,
      })
      .toFile(outputPath);

    const originalSize = fs.statSync(inputPath).size / 1024;
    const optimizedSize = fs.statSync(outputPath).size / 1024;

    console.log(
      `${file}: ${originalSize.toFixed(1)} KB → ${optimizedSize.toFixed(1)} KB`,
    );
  } catch (error) {
    console.error(`Failed: ${file}`, error.message);
  }
}

console.log("Logo optimisation complete.");

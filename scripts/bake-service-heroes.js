const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const assets =
  "C:/Users/HP/.cursor/projects/c-Users-HP-Desktop-Unit-web-site/assets";
const outDir = "C:/Users/HP/Desktop/Unit web site/public/images";

/** Natural photos only — no green overlay baked in */
const jobs = [
  {
    src: path.join(assets, "softgel-clean-final.jpg"),
    out: "softgel-hero.jpg",
  },
  {
    src: path.join(assets, "hardcap-bg-v2.jpg"),
    out: "hardcap-hero.jpg",
  },
  {
    src: path.join(assets, "powder-bg-v2.jpg"),
    out: "powder-hero.jpg",
  },
  {
    src: path.join(assets, "oil-bg-v2.jpg"),
    out: "oil-hero.jpg",
  },
];

async function exportNatural(src, outName) {
  const finalPath = path.join(outDir, outName);
  const tmp = `${finalPath}.tmp.jpg`;
  await sharp(src)
    .resize(1920, 1080, { fit: "cover", position: "right" })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(tmp);
  fs.renameSync(tmp, finalPath);
  console.log("ok", outName, fs.statSync(finalPath).size);
}

(async () => {
  for (const job of jobs) {
    if (!fs.existsSync(job.src)) {
      console.log("skip missing", job.src);
      continue;
    }
    await exportNatural(job.src, job.out);
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

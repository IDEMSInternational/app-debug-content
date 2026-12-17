// Copies a synced content pack with its content_version replaced, so that apps with newer
// bundled content still use it (they skip packs built from older content).
// The pack's version is the SHA-256 of the bundle text, so it changes too.
// Usage: node tag_remote_content_pack.js <synced pack folder> <content version> <output folder>
const fs = require("fs");
const path = require("path");
const { createHash } = require("crypto");

const [packFolder, contentVersion, outputFolder] = process.argv.slice(2);
if (!packFolder || !/^\d+(\.\d+)*$/.test(contentVersion ?? "") || !outputFolder) {
  console.error(
    "Usage: node tag_remote_content_pack.js <synced pack folder> <content version, e.g. 99.0.0> <output folder>"
  );
  process.exit(1);
}

const manifestFile = fs.readdirSync(packFolder).find((name) => name.endsWith(".content.json"));
const manifest = JSON.parse(fs.readFileSync(path.join(packFolder, manifestFile), "utf8"));
const bundleFile = `${manifest.pack}.sheets.${manifest.version}.json`;
const bundle = JSON.parse(fs.readFileSync(path.join(packFolder, bundleFile), "utf8"));

bundle.content_version = contentVersion;
const bundleText = JSON.stringify(bundle);
const version = createHash("sha256").update(bundleText, "utf8").digest("hex");
const size_kb = Math.round(Buffer.byteLength(bundleText, "utf8") / 102.4) / 10;

fs.mkdirSync(outputFolder, { recursive: true });
fs.writeFileSync(path.join(outputFolder, `${manifest.pack}.sheets.${version}.json`), bundleText);
fs.writeFileSync(
  path.join(outputFolder, manifestFile),
  JSON.stringify({ ...manifest, version, size_kb, content_version: contentVersion }, null, 2)
);
console.log(`${manifest.pack} ${contentVersion}: ${version}`);

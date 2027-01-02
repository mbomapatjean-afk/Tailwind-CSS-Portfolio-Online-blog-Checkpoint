import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDirectories = [
  "src/components/images/articles",
  "src/components/images/article",
  "src/components/article/images",
  "src/components/articles/images",
  "public/images/articles",
];
const outputDirectory = path.join(root, "public/images/articles");
const manifestPath = path.join(root, "src/content/generated/article-images.json");
const supportedExtensions = new Set([".avif", ".webp", ".jpg", ".jpeg", ".png"]);
const extensionPreference = [".avif", ".webp", ".jpg", ".jpeg", ".png"];

const articleAliases = {
  paradis: ["paradis"],
  "man-hou-jesus": ["manhoujesus", "manhou"],
  "tu-m-as-aime": ["tumasaime"],
  "ma-reconnaissance": ["mareconnaissance"],
  "ancien-des-jours": ["anciendesjours"],
  "il-veille-sur-moi": ["ilveillesurmoijesussauveur", "ilveillesurmoi"],
  "beni-soit-le-dieu-israel": ["benisoitledieudisrael", "benisoitledieuisrael"],
};

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("en")
    .replace(/[^a-z0-9]/g, "");
}

async function listImages(directory, sourcePriority) {
  try {
    const entries = await readdir(path.join(root, directory), { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => supportedExtensions.has(path.extname(name).toLowerCase()))
      .map((name) => ({ name, source: path.join(root, directory, name), normalized: normalize(path.parse(name).name), sourcePriority }));
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }
}

const allImages = (await Promise.all(imageDirectories.map((directory, sourcePriority) => listImages(directory, sourcePriority)))).flat();
const manifest = {};
await mkdir(outputDirectory, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

for (const [articleId, aliases] of Object.entries(articleAliases)) {
  const ranked = allImages
    .map((image) => {
      const alias = aliases.find((candidate) => image.normalized === candidate || image.normalized.includes(candidate));
      if (!alias) return null;
      return {
        ...image,
        exact: image.normalized === alias ? 0 : 1,
        extensionRank: extensionPreference.indexOf(path.extname(image.name).toLowerCase()),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.sourcePriority - b.sourcePriority || a.exact - b.exact || a.extensionRank - b.extensionRank || a.name.localeCompare(b.name, "en"));

  const selected = ranked[0];
  if (!selected) {
    console.warn(`[article-images] Image non trouvée pour : ${articleId}`);
    continue;
  }

  const extension = path.extname(selected.name).toLowerCase();
  const contents = await readFile(selected.source);
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 16);
  const destinationName = `${articleId}.${version}${extension}`;
  const destination = path.join(outputDirectory, destinationName);
  if (path.resolve(selected.source) !== path.resolve(destination)) {
    await copyFile(selected.source, destination);
  }
  manifest[articleId] = `/images/articles/${destinationName}`;
  console.log(`[article-images] ${articleId} <- ${selected.name}`);
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`[article-images] ${Object.keys(manifest).length}/${Object.keys(articleAliases).length} image(s) associée(s).`);

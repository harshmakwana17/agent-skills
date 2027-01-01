import { unzipSync, zipSync } from "fflate";

const base = new URL("./downloads/", import.meta.url);
async function unpack(id) {
  const res = await fetch(new URL(id + ".zip", base));
  if (!res.ok) throw Error("Missing package");
  const bytes = new Uint8Array(await res.arrayBuffer());
  const entries = unzipSync(bytes, {
    filter: ({ name, originalSize }) =>
      name.startsWith(id + "/") &&
      !name.includes("..") &&
      !name.includes("\\") &&
      originalSize < 2_000_000,
  });
  if (!entries[id + "/SKILL.md"]) throw Error("Incomplete package");

  return entries;
}
export async function readGuide(id, file) {
  if (
    !/^[a-z0-9-]+$/.test(id) ||
    !file.endsWith(".md") ||
    file.includes("/") ||
    file.includes("..")
  )
    throw Error("Invalid guide");
  const bytes = (await unpack(id))[id + "/references/" + file];
  if (!bytes) throw Error("Guide not found");
  return new TextDecoder().decode(bytes);
}

// Fetch only the selected, locally packaged archives. Keep original skill paths.
export async function downloadPack(slugs) {
  const ids = [...new Set(slugs)];
  if (
    !ids.length ||
    ids.length > 100 ||
    ids.some((id) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))
  )
    throw Error("Invalid skill selection");
  const files = Object.create(null);
  for (let i = 0; i < ids.length; i += 5) {
    await Promise.all(
      ids.slice(i, i + 5).map(async (id) => {
        const entries = await unpack(id);
        for (const [path, value] of Object.entries(entries))
          files[path] = value;
      }),
    );
  }
  const url = URL.createObjectURL(
    new Blob([zipSync(files, { level: 0 })], { type: "application/zip" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "corekit-" + ids.length + "-skills.zip";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

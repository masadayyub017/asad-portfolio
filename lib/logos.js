import fs from "node:fs";
import path from "node:path";

// Drop an official file into public/logos and it appears on the site.
// The README lists the file names.
export function findLogo(name) {
  for (const type of ["svg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "logos", `${name}.${type}`))) {
      return `/logos/${name}.${type}`;
    }
  }
  return null;
}

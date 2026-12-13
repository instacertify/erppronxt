import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const here = dirname(fileURLToPath(import.meta.url));
const built = resolve(here, "../../instacertify/instacertify/public/ic_app/index.html");
const page = resolve(here, "../../instacertify/instacertify/www/ic_app.html");
const html = readFileSync(built, "utf8");
writeFileSync(page, html);
console.log("Wrote", page);

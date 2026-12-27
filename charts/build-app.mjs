import {build} from "esbuild";
import {createHash} from "node:crypto";
import {copyFileSync,readFileSync,writeFileSync} from "node:fs";

await build({entryPoints:["standalone/app.js"],outfile:"dist/app.js",bundle:true,minify:true,target:"es2022"});
const files = ["index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png"];
for (const name of files) copyFileSync("standalone/"+name,"dist/"+name);
copyFileSync("THIRD-PARTY-NOTICES.txt","dist/THIRD-PARTY-NOTICES.txt");
const hash = createHash("sha256");
for (const name of [...files,"app.js","app.css"]) hash.update(readFileSync("dist/"+name));
const sw = readFileSync("standalone/sw.js","utf8");
hash.update(sw);
writeFileSync("dist/sw.js",sw.replace("__BUILD__",hash.digest("hex").slice(0,16)));

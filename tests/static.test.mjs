// Test static (fără browser): fallback <noscript> cu linkuri, CSP fără origini externe, dicționarul de corp JSON valid.
import fs from "node:fs"; import path from "node:path"; import {fileURLToPath} from "node:url";
const html = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html"), "utf8");
let bad = 0; const ck = (n, c) => { console.log((c ? "  ok  " : "FAIL  ") + n); if (!c) bad++; };
ck("noscript prezent și consistent", /<noscript>[\s\S]{200,}<\/noscript>/.test(html));
const csp = (html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]*)"/) || [])[1] || "";
ck("CSP definit", csp.length > 20);
ck("CSP fără origini http(s) externe în script-src", !/script-src[^;]*https?:/.test(csp));
const d = html.match(/<script type="application\/json" id="pi-body-dict">([\s\S]*?)<\/script>/);
let j = null; try { j = JSON.parse(d[1]); } catch (e) {}
ck("pi-body-dict este JSON valid", !!j);
ck("fiecare intrare are limba en", !!j && Object.values(j).every(v => v && typeof v.en === "string"));
process.exit(bad ? 1 : 0);

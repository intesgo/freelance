#!/usr/bin/env node
/* ══ MAPA DEL SISTEMA WEB · 29 nov 2026 ═══════════════════════════════════════
   sistema-web.html pesa ~2 MB: buscar a mano dónde vive cada pantalla gasta minutos
   en cada sesión. Este script lo calcula en segundos desde el propio archivo (nunca
   queda viejo) y escribe docs/MAPA-SISTEMA-WEB.md:
     módulo del menú → componente → líneas donde vive → pruebas que lo cubren.
   Uso:  node scripts/mapa.js            (escribe el mapa y lo muestra)
         node scripts/mapa.js pedidos    (solo las filas que contengan «pedidos») */
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const web = fs.readFileSync(path.join(RAIZ, "sistema-web.html"), "utf-8");
const lineas = web.split("\n");
const filtro = (process.argv[2] || "").toLowerCase();

const lineaDe = (idx) => web.slice(0, idx).split("\n").length;
const version = (txt) => ((txt.match(/const VERSION = \{ n:"([^"]+)"/) || [])[1] || "?");

/* 1) módulos del menú */
const ini = web.indexOf("const SECCIONES = [");
const fin = web.indexOf("];", ini);
const secciones = [...web.slice(ini, fin).matchAll(/\{\s*key:"([^"]+)"[^}]*?label:"([^"]+)"(?:[^}]*?sub:"([^"]*)")?/g)]
  .map(m => ({ key:m[1], label:m[2], sub:m[3] || "" }));

/* 2) qué componente pinta cada módulo (el switch de render) */
const compDe = {};
for (const m of web.matchAll(/case "([\w-]+)":\s*\n?\s*return <(\w+)/g)) if (!compDe[m[1]]) compDe[m[1]] = m[2];

/* 3) dónde vive cada componente: desde su «function X(» hasta la siguiente función de nivel superior */
const inicios = [];
lineas.forEach((l, i) => { const m = l.match(/^function (\w+)\s*\(/); if (m) inicios.push({ nombre:m[1], linea:i+1 }); });
const rango = (nombre) => {
  const k = inicios.findIndex(f => f.nombre === nombre);
  if (k < 0) return null;
  return [inicios[k].linea, (inicios[k+1] ? inicios[k+1].linea - 1 : lineas.length)];
};

/* 4) qué pruebas lo nombran */
const dirP = path.join(RAIZ, "pruebas");
const pruebas = fs.readdirSync(dirP).filter(f => f.endsWith(".js") && f !== "pruebas.js" && f !== "rutas.js")
  .map(f => ({ f, txt: fs.readFileSync(path.join(dirP, f), "utf-8") }));
const cubre = (comp) => comp ? pruebas.filter(p => p.txt.includes(comp)).map(p => p.f.replace(/\.js$/, "")) : [];

const filas = secciones.map(s => {
  const comp = compDe[s.key] || "";
  const r = rango(comp);
  return { ...s, comp, r, tests: cubre(comp) };
}).filter(f => !filtro || (f.key + " " + f.label + " " + f.sub + " " + f.comp).toLowerCase().includes(filtro));

const apps = ["sistema-web","freelance-completo","Comisionista","socio-comercial","proveedor-freelance","transportista-app"]
  .map(a => { const t = fs.readFileSync(path.join(RAIZ, a + ".html"), "utf-8"); return `${a} v${version(t)}`; });
const cache = ((fs.readFileSync(path.join(RAIZ, "sw.js"), "utf-8").match(/const CACHE = "([^"]+)"/) || [])[1]) || "?";

let md = "# Mapa del Sistema Web (generado · no editar a mano)\n\n";
md += "Se regenera con `node scripts/mapa.js`. Versiones: " + apps.join(" · ") + " · caché " + cache + ".\n\n";
md += "| Módulo (menú) | key | Componente | Líneas en sistema-web.html | Pruebas que lo cubren |\n|---|---|---|---|---|\n";
for (const f of filas) md += `| ${f.label} — ${f.sub} | ${f.key} | ${f.comp || "—"} | ${f.r ? f.r[0] + "–" + f.r[1] : "—"} | ${f.tests.join(", ") || "—"} |\n`;
md += "\nPruebas atadas a versión/caché (correr siempre al subir VERSION/CACHE): test_cambios_419, test_cambios_422, test_fe01_tarifas, test_fe03_pagos.\n";

if (!filtro) { fs.mkdirSync(path.join(RAIZ, "docs"), { recursive:true }); fs.writeFileSync(path.join(RAIZ, "docs", "MAPA-SISTEMA-WEB.md"), md); }
console.log(md);

/* Dónde está cada cosa, sin rutas escritas a mano.
   Antes los arneses apuntaban a /tmp/... y solo corrían en la máquina donde
   se escribieron. Ahora se resuelven desde este archivo, así funcionan igual
   en tu computador y en el robot que publica. */
const fs = require("fs"), path = require("path");

const RAIZ = path.join(__dirname, "..");                 // el repo de las apps
const app  = (nombre) => path.join(RAIZ, nombre.endsWith(".html") ? nombre : nombre + ".html");

const umd = (paquete, archivo) =>
  fs.readFileSync(path.join(path.dirname(require.resolve(paquete + "/package.json")), "umd", archivo), "utf-8");

/* Las migraciones NO viven aquí: viven en el otro repositorio, el archivo del
   sistema (intesgo/Freelance-Sistema), que se clona al lado de este. Se
   resuelve desde este archivo por la misma razón que todo lo demás: para que
   ningún arnés lleve una ruta escrita a mano. Quien lo tenga en otro sitio lo
   dice con FREELANCE_MIGRACIONES y no toca ni una prueba. */
const MIGRACIONES = process.env.FREELANCE_MIGRACIONES ||
  path.join(RAIZ, "..", "Freelance-Sistema", "migraciones");
const migracion = (nombre) =>
  path.join(MIGRACIONES, nombre.endsWith(".sql") ? nombre : nombre + ".sql");

/* ══ COMPILADOR RÁPIDO PARA PRUEBAS · 29 nov 2026 ══════════════════════════
   Las pruebas compilan la app (JSX → JS) una vez por comprobación y otra por cada
   mutante: con Babel eso son ~4 s por vuelta sobre apps de 1,6 MB, y las 3 pruebas
   más lentas pasaban casi 2 minutos solo compilando. esbuild hace lo mismo
   (React.createElement) unas 7 veces más rápido. Se usa SOLO cuando el arnés pide
   exactamente { presets:["react"] }; cualquier otra opción (plugins, AST, etc.) sigue
   yendo a Babel. Si esbuild falla al compilar, se reintenta con Babel para que el
   veredicto (y el mensaje de error) sea el de siempre. La publicación real
   (scripts/compilar.js) NO cambia: sigue con Babel.
   Para volver a Babel en todo: PRUEBAS_BABEL=1. */
const BabelReal = require("@babel/standalone");
let esbuild = null;
try { esbuild = require("esbuild"); } catch (e) { esbuild = null; }
const soloReact = (o) => o && Object.keys(o).length === 1 && Array.isArray(o.presets)
  && o.presets.length === 1 && o.presets[0] === "react";
const Babel = Object.assign(Object.create(BabelReal), {
  transform(codigo, opciones) {
    if (esbuild && process.env.PRUEBAS_BABEL !== "1" && soloReact(opciones)) {
      try {
        const r = esbuild.transformSync(codigo, { loader:"jsx", jsx:"transform",
          jsxFactory:"React.createElement", jsxFragment:"React.Fragment", logLevel:"silent" });
        return { code: r.code };
      } catch (e) { /* cae a Babel: mismo veredicto y mismo mensaje que antes */ }
    }
    return BabelReal.transform(codigo, opciones);
  },
});

module.exports = {
  RAIZ, app, MIGRACIONES, migracion,
  Babel,
  react:      () => umd("react", "react.production.min.js"),
  reactDom:   () => umd("react-dom", "react-dom.production.min.js"),
  reactDev:   () => umd("react", "react.development.js"),
  reactDomDev:() => umd("react-dom", "react-dom.development.js"),
};

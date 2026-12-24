import { build } from "esbuild";
await build({ entryPoints: ["src/main.js"], bundle: true, minify: true, format: "iife", globalName: "TXI", outfile: "../assets/match3d.js", target: "es2022", banner: { js: "/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */" } });
await build({ entryPoints: ["src/page.css"], bundle: true, minify: true, loader: { ".woff2": "dataurl" }, outfile: "../assets/app.css", target: "chrome111", banner: { css: "/* TouchlineXI page style. Source: match3d/src. Fonts: Sofia Sans (SIL Open Font License, see match3d/src/fonts/OFL.txt). */" } });

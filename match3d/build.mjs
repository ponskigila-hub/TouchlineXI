import { build } from "esbuild";
await build({ entryPoints: ["src/main.js"], bundle: true, minify: true, format: "iife", globalName: "TXI", loader: { ".css": "text" }, outfile: "../assets/match3d.js", target: "es2022", banner: { js: "/* TouchlineXI 3D match. Source: match3d/src. Includes three.js (MIT). */" } });

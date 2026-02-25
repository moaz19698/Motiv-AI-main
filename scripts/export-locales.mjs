import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const projectRoot = process.cwd();

const loadExport = async (tsFilePath) => {
  const source = readFileSync(tsFilePath, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;

  const mod = await import(`data:text/javascript;charset=utf-8,${encodeURIComponent(js)}`);
  return mod;
};

const writeJson = (filePath, data) => {
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
};

const run = async () => {
  const enPath = path.join(projectRoot, "src", "i18n", "translations", "en.ts");
  const arPath = path.join(projectRoot, "src", "i18n", "translations", "ar.ts");

  const enMod = await loadExport(enPath);
  const arMod = await loadExport(arPath);

  if (!enMod.en || !arMod.ar) {
    throw new Error("Failed to load translation exports (expected export const en/ar)");
  }

  const outEn = path.join(projectRoot, "src", "locales", "en", "common.json");
  const outAr = path.join(projectRoot, "src", "locales", "ar", "common.json");

  writeJson(outEn, enMod.en);
  writeJson(outAr, arMod.ar);

  // eslint-disable-next-line no-console
  console.log("Wrote:", outEn);
  // eslint-disable-next-line no-console
  console.log("Wrote:", outAr);
};

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

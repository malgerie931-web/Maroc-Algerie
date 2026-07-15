import fs from "fs";
import path from "path";

const EXTENSION_DIR = "./extension";
const OUTPUT_FILE = "./src/extensionFiles.ts";

function compile() {
  console.log("Compiling extension files...");
  if (!fs.existsSync(EXTENSION_DIR)) {
    console.error("Extension directory not found!");
    return;
  }

  const files = [];
  const listFiles = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        listFiles(fullPath);
      } else if (entry.isFile()) {
        const relativePath = path.relative(EXTENSION_DIR, fullPath).replace(/\\/g, "/");
        // Skip hidden files, system files or artifacts
        if (entry.name.startsWith(".") || entry.name.endsWith(".zip") || entry.name === "package-lock.json") {
          continue;
        }
        
        // Read text content
        const content = fs.readFileSync(fullPath, "utf8");
        files.push({
          name: relativePath,
          content: content
        });
      }
    }
  };

  listFiles(EXTENSION_DIR);

  const fileContent = `// ============================================
// Zyrix – Extension Files Bundle Module
// Houses all Chrome extension files in-memory
// for instant ZIP packaging on the client
// Generated automatically by build-extension-bundle.js
// ============================================

export interface ExtensionFile {
  name: string;
  content: string;
}

export const EXTENSION_FILES: ExtensionFile[] = ${JSON.stringify(files, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, fileContent, "utf8");
  console.log(`Successfully compiled ${files.length} files into ${OUTPUT_FILE}`);
}

compile();

import { readFileSync } from "fs";
import { join } from "path";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const TEST_FILE = process.argv[2] || join(process.cwd(), "scripts", "test-file.txt");

const run = async () => {
  let fileBuffer: Buffer;
  try {
    fileBuffer = readFileSync(TEST_FILE);
  } catch {
    console.error(`File not found: ${TEST_FILE}`);
    console.log("Usage: bun run scripts/test-upload.ts [path/to/file]");
    process.exit(1);
  }

  const fileName = TEST_FILE.split("/").pop() || "test-file.txt";
  const blob = new Blob([fileBuffer]);
  const formData = new FormData();
  formData.append("file", blob, fileName);

  try {
    const response = await fetch(`${BASE_URL}/api/upload`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Upload error:", error);
  }
};

run();

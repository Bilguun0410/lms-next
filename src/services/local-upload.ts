import { writeFile, mkdir } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export const uploadToLocal = async (uploadedFile: File): Promise<string> => {
  await mkdir(UPLOAD_DIR, { recursive: true });

  const filename = `${Date.now()}-${uploadedFile.name.replace(/[^a-zA-Z0-9.-]/g, "")}`;
  const filePath = path.join(UPLOAD_DIR, filename);

  const buffer = Buffer.from(await uploadedFile.arrayBuffer());
  await writeFile(filePath, buffer);

  // Returns path served by Next.js public folder
  return `/uploads/${filename}`;
};

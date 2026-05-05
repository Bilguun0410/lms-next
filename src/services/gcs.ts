import { Storage } from "@google-cloud/storage";
import path from "path";

const storage = new Storage({
  keyFilename: path.join(process.cwd(), "gcs-key.json"),
  projectId: "erxes-305307",
});

const bucket = storage.bucket("nextjs-assets");

export const uploadToGCS = async (file: File): Promise<string> => {
  const filename = file.name;
  const buffer = await file.arrayBuffer();

  const blob = bucket.file(Date.now() + "_" + filename);
  const blobStream = blob.createWriteStream({
    resumable: false,
    metadata: {
      contentType: file.type,
    },
  });

  return new Promise((resolve, reject) => {
    blobStream.on("error", (err) => {
      reject(err);
    });

    blobStream.on("finish", () => {
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${blob.name}`;
      resolve(publicUrl);
    });

    blobStream.end(Buffer.from(buffer));
  });
};

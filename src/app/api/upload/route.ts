import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { uploadToGCS } from "@/services/gcs";
import { uploadToLocal } from "@/services/local-upload";

export async function POST(req: NextRequest): Promise<NextResponse> {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = formData.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }

  try {
    const gcsKeyPath = path.join(process.cwd(), "gcs-key.json");
    let url: string;

    if (fs.existsSync(gcsKeyPath)) {
      url = await uploadToGCS(file);
    } else {
      console.log("GCS key not found, using local upload");
      const relativePath = await uploadToLocal(file);
      const protocol = req.headers.get("x-forwarded-proto") || "http";
      const host = req.headers.get("host");
      url = `${protocol}://${host}${relativePath}`;
    }

    return NextResponse.json({ url });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: `Upload failed: ${(err as Error).message}` },
      { status: 500 },
    );
  }
}

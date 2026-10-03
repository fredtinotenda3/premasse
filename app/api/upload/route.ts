// app/api/upload/route.ts
// Handles multipart file uploads for service request documents.
// Validates file type + size, uploads to Cloudinary, saves metadata to DB.
//
// SECURITY: previously had NO ownership check at all — any caller who knew
// (or encountered) a requestId could upload arbitrary files to ANY client's
// request. Now: once a request is linked to an account (userId set),
// uploads require the caller to be that owner or an admin. Before it's
// linked — the public, pre-login submission flow this endpoint was
// originally built for — uploads are still allowed without a session,
// since there's no account to check against yet.

import { NextRequest, NextResponse } from "next/server";
import { auth }                  from "@/auth";
import { prisma }               from "@/lib/prisma";
import { uploadToCloudinary }   from "@/lib/cloudinary";

// ── Constants ─────────────────────────────────────────────────────────────────

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/msword",                                                    // .doc
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
]);

const ALLOWED_EXTENSIONS = new Set([
  ".pdf", ".jpg", ".jpeg", ".png", ".doc", ".docx",
]);

// ── POST /api/upload ──────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  // 1. Parse multipart form
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid form data." },
      { status: 400 }
    );
  }

  const file      = formData.get("file")      as File | null;
  const requestId = formData.get("requestId") as string | null;

  // 2. Validate inputs
  if (!file || !requestId) {
    return NextResponse.json(
      { success: false, error: "Both file and requestId are required." },
      { status: 400 }
    );
  }

  // 3. Validate request exists
  const serviceRequest = await prisma.serviceRequest.findUnique({
    where:  { id: requestId },
    select: { id: true, status: true, userId: true, clientEmail: true },
  });

  if (!serviceRequest) {
    return NextResponse.json(
      { success: false, error: "Service request not found." },
      { status: 404 }
    );
  }

  // 3b. Ownership check — only once the request is linked to an account.
  // An unclaimed (userId === null) request is still reachable by anyone who
  // has its id, matching the original anonymous-submission design; once a
  // client registers/logs in and it's linked to them, only that client (or
  // an admin) may add further documents.
  if (serviceRequest.userId) {
    const session = await auth();
    const isAdmin = session?.user?.role === "ADMIN";
    const isOwner =
      !!session?.user &&
      (session.user.id === serviceRequest.userId ||
        session.user.email === serviceRequest.clientEmail);

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { success: false, error: "Unauthorised." },
        { status: 401 }
      );
    }
  }

  // Prevent uploads to completed/cancelled requests
  if (["COMPLETED", "CANCELLED"].includes(serviceRequest.status)) {
    return NextResponse.json(
      { success: false, error: "Cannot upload documents to a closed request." },
      { status: 409 }
    );
  }

  // 4. Validate file size
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      {
        success: false,
        error: `File too large. Maximum size is ${MAX_FILE_SIZE_BYTES / 1024 / 1024} MB.`,
      },
      { status: 413 }
    );
  }

  // 5. Validate file type (MIME + extension double-check)
  const ext = "." + file.name.split(".").pop()?.toLowerCase();
  if (!ALLOWED_MIME_TYPES.has(file.type) || !ALLOWED_EXTENSIONS.has(ext)) {
    return NextResponse.json(
      {
        success: false,
        error: "File type not allowed. Accepted: PDF, JPG, PNG, DOC, DOCX.",
      },
      { status: 415 }
    );
  }

  // 6. Cap documents per request at 10
  const existingCount = await prisma.document.count({
    where: { requestId },
  });

  if (existingCount >= 10) {
    return NextResponse.json(
      { success: false, error: "Maximum of 10 documents per request." },
      { status: 409 }
    );
  }

  // 7. Convert File to Buffer for Cloudinary
  const arrayBuffer = await file.arrayBuffer();
  const buffer      = Buffer.from(arrayBuffer);

  // 8. Upload to Cloudinary
  let cloudinaryResult: { secureUrl: string; publicId: string };
  try {
    cloudinaryResult = await uploadToCloudinary(buffer, {
      folder:   `premasse/requests/${requestId}`,
      filename: file.name,
      mimeType: file.type,
    });
  } catch (err) {
    console.error("[api/upload] Cloudinary upload failed:", err);
    return NextResponse.json(
      { success: false, error: "File upload failed. Please try again." },
      { status: 500 }
    );
  }

  // 9. Save document metadata to DB
  const document = await prisma.document.create({
    data: {
      requestId,
      fileUrl:  cloudinaryResult.secureUrl,
      publicId: cloudinaryResult.publicId,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
    },
    select: {
      id:         true,
      fileName:   true,
      fileUrl:    true,
      fileType:   true,
      fileSize:   true,
      uploadedAt: true,
    },
  });

  console.info(
    `[api/upload] Document uploaded: ${document.id} for request ${requestId} (${file.name}, ${file.size} bytes)`
  );

  return NextResponse.json(
    { success: true, document },
    { status: 201 }
  );
}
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
import { hasRequestAccessCookie } from "@/lib/request-access";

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

// ── File signature check ──────────────────────────────────────────────────────
// The browser-supplied MIME type and extension are trivially spoofable, so the
// file's leading bytes must also match one of the allowed formats.

function matchesAllowedSignature(buf: Buffer): boolean {
  const startsWith = (...bytes: number[]) =>
    buf.length >= bytes.length && bytes.every((b, i) => buf[i] === b);

  return (
    startsWith(0x25, 0x50, 0x44, 0x46) ||                         // %PDF
    startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a) || // PNG
    startsWith(0xff, 0xd8, 0xff) ||                               // JPEG
    startsWith(0x50, 0x4b, 0x03, 0x04) ||                         // DOCX (zip)
    startsWith(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1)    // legacy DOC
  );
}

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
    select: { id: true, status: true, userId: true, clientEmail: true, createdAt: true },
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

  // 3c. Unclaimed (anonymous) requests: the caller must hold the signed
  // access cookie issued when the request was created (or be an admin), and
  // uploads are only accepted for 7 days after submission.
  if (!serviceRequest.userId) {
    const session = await auth();
    const isAdmin = session?.user?.role === "ADMIN";
    const ageMs = Date.now() - serviceRequest.createdAt.getTime();

    if (!isAdmin) {
      if (!hasRequestAccessCookie(req, requestId)) {
        return NextResponse.json(
          { success: false, error: "Unauthorised. Please sign in to your portal to add documents." },
          { status: 401 }
        );
      }
      if (ageMs > 7 * 24 * 60 * 60 * 1000) {
        return NextResponse.json(
          { success: false, error: "This upload window has closed. Please sign in to your portal." },
          { status: 401 }
        );
      }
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

  if (!matchesAllowedSignature(buffer)) {
    return NextResponse.json(
      {
        success: false,
        error: "File content does not match an allowed type. Accepted: PDF, JPG, PNG, DOC, DOCX.",
      },
      { status: 415 }
    );
  }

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
// lib/cloudinary.ts
// Cloudinary v2 SDK configured from env vars.
// Import { cloudinary } from here — never instantiate directly.
// Used server-side only (API routes, server actions).

import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key:    process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
  secure:     true,
});

export { cloudinary };

// ── Resource type helper ──────────────────────────────────────────────────────
// Cloudinary stores images under "image" and everything else (pdf/doc/docx)
// under "raw". Both upload and delete/sign calls must agree on this, derived
// from the document's stored MIME type — previously delete() hardcoded "raw",
// which silently failed to remove image uploads from Cloudinary.

export function resourceTypeFromMime(mimeType: string): "image" | "raw" {
  return mimeType.startsWith("image/") ? "image" : "raw";
}

// ── Upload helper ─────────────────────────────────────────────────────────────
// Uploads a file buffer to a specific folder in Cloudinary as a PRIVATE
// ("authenticated" delivery type) asset — client documents are sensitive, so
// the resulting secure_url is deliberately NOT publicly viewable. Access is
// only ever granted through getSignedDocumentUrl(), from a route that has
// already checked the requester owns (or administers) the document.

export async function uploadToCloudinary(
  buffer: Buffer,
  options: {
    folder:   string;       // e.g. "premasse/requests/clx123"
    filename: string;       // original file name, used as public_id
    mimeType: string;
  }
): Promise<{ secureUrl: string; publicId: string; resourceType: "image" | "raw" }> {
  const resourceType = resourceTypeFromMime(options.mimeType);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder:           options.folder,
        public_id:        sanitizeFilename(options.filename),
        resource_type:    resourceType,
        allowed_formats:  ["pdf", "jpg", "jpeg", "png", "doc", "docx"],
        // "authenticated" = not retrievable via the plain secure_url; every
        // access must go through a signed, time-limited URL.
        type:             "authenticated",
        tags:             ["premasse", "request-document"],
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload returned no result"));
        } else {
          resolve({
            secureUrl:    result.secure_url,
            publicId:     result.public_id,
            resourceType,
          });
        }
      }
    );

    uploadStream.end(buffer);
  });
}

// ── Signed URL helper ─────────────────────────────────────────────────────────
// Generates a short-lived (5 min) signed URL for an "authenticated" asset.
// Callers MUST verify the requester is authorised (admin, the owning client,
// or — for a still-anonymous, not-yet-claimed request — anyone, matching the
// upload endpoint's own policy) before calling this.

export function getSignedDocumentUrl(
  publicId: string,
  resourceType: "image" | "raw",
  expiresInSeconds = 300
): string {
  const expiresAt = Math.floor(Date.now() / 1000) + expiresInSeconds;
  return cloudinary.url(publicId, {
    resource_type: resourceType,
    type:          "authenticated",
    sign_url:      true,
    secure:        true,
    expires_at:    expiresAt,
  });
}

// ── Delete helper ─────────────────────────────────────────────────────────────
// Deletes a file from Cloudinary by its public_id. resourceType MUST match
// what it was uploaded as (see resourceTypeFromMime) or Cloudinary silently
// no-ops instead of deleting.

export async function deleteFromCloudinary(
  publicId: string,
  resourceType: "image" | "raw"
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    type:          "authenticated",
  });
}

// ── Sanitize filename ─────────────────────────────────────────────────────────
// Cloudinary public_ids can't contain special chars.

function sanitizeFilename(name: string): string {
  return name
    .replace(/\.[^.]+$/, "")          // strip extension
    .replace(/[^a-zA-Z0-9_-]/g, "_")  // replace special chars
    .slice(0, 100);                    // cap at 100 chars
}

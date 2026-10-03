// app/api/documents/[id]/view/route.ts
// GET /api/documents/:id/view — redirects to a short-lived (5 min) signed
// Cloudinary URL for the document, after checking the requester is allowed
// to see it.
//
// SECURITY: documents used to be linked to directly via their permanent
// Cloudinary secure_url, stored and rendered as a plain <a href>. Since that
// URL was uploaded as a public "upload" asset, anyone who ever obtained the
// link — through a shared screenshot, a server log, browser history, etc. —
// could view a client's document forever, with no authentication at all.
// Uploads are now private ("authenticated" delivery, see lib/cloudinary.ts),
// so the permanent URL alone is no longer sufficient to view the file —
// this route is the only way to get a working link, and only after an
// ownership check.

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getSignedDocumentUrl, resourceTypeFromMime } from "@/lib/cloudinary";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const document = await prisma.document.findUnique({
    where: { id },
    select: {
      id: true,
      publicId: true,
      fileType: true,
      request: { select: { userId: true, clientEmail: true } },
    },
  });

  if (!document) {
    return NextResponse.json({ success: false, error: "Not found." }, { status: 404 });
  }

  // Same ownership policy as POST /api/upload: once a request is linked to
  // an account, only that account (or an admin) may view its documents;
  // while still unclaimed/anonymous, it's reachable by anyone with the id.
  if (document.request.userId) {
    const session = await auth();
    const isAdmin = session?.user?.role === "ADMIN";
    const isOwner =
      !!session?.user &&
      (session.user.id === document.request.userId ||
        session.user.email === document.request.clientEmail);

    if (!isAdmin && !isOwner) {
      return NextResponse.json({ success: false, error: "Unauthorised." }, { status: 401 });
    }
  }

  const signedUrl = getSignedDocumentUrl(
    document.publicId,
    resourceTypeFromMime(document.fileType)
  );

  return NextResponse.redirect(signedUrl, { status: 302 });
}

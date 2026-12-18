import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const headerSecret = req.headers.get("x-sanity-secret");

  if (secret && headerSecret !== secret) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const type = typeof body?._type === "string" ? body._type : null;

    revalidateTag("sanity", "max");

    const typeToTag: Record<string, string> = {
      project: "projects",
      service: "services",
      journalArticle: "journal",
      review: "reviews",
      faq: "faqs",
      teamMember: "team",
      siteSettings: "siteSettings",
      websiteShowcase: "websites",
    };

    if (type && typeToTag[type]) {
      revalidateTag(typeToTag[type], "max");
    }

    return NextResponse.json({ revalidated: true, type, now: Date.now() });
  } catch {
    return NextResponse.json({ revalidated: false }, { status: 400 });
  }
}

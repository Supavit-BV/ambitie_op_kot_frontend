import { clerkMiddleware } from "@clerk/nextjs/server";

// Auth checks live in the resources themselves (e.g. app/(admin)/dashboard/page.tsx
// checks auth()+publicMetadata.role) rather than here — Clerk's Core 3 guidance
// is to avoid middleware path-matching, since it can diverge from how Next.js
// actually routes requests. This just keeps the auth context available.
export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};

# Auth

Authenticatie loopt via **[Clerk](https://clerk.com)**, niet via een zelfgebouwde
JWT-flow. Zie `proxy.ts`, `app/layout.tsx` (`<ClerkProvider>`),
`app/sign-in/[[...sign-in]]/page.tsx`, en `components/map/SiteHeader.tsx`
(`<Show when="signed-in/-out">`, `<UserButton />`).

- **Rollen**: bijgehouden via Clerk `publicMetadata.role` (bv. `"admin"`) — geen
  Organizations, geen apart User-model. Rol toekennen:

  ```bash
  npx clerk@latest api /users/<user_id> -X PATCH -d '{"public_metadata":{"role":"admin"}}'
  ```

- **Toegangscontrole**: leeft in de resource zelf (bv.
  `app/(admin)/dashboard/page.tsx` roept `auth()` + `clerkClient()` aan en checkt
  `publicMetadata.role`), niet in middleware — Clerk's Core 3-richtlijn, want
  middleware-padmatching kan afwijken van hoe Next.js daadwerkelijk routeert.
- **Backend**: geeft zelf geen tokens uit. Zodra een backend-endpoint bescherming
  nodig heeft, verifieer je het Clerk-sessietoken daar (RS256 tegen Clerk's JWKS)
  — zie `ambitie_op_kot_backend/app/core/security.py`.

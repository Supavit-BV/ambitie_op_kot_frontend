# Auth

Authenticatie loopt via **[Clerk](https://clerk.com)**, niet via een zelfgebouwde
JWT-flow. Zie `proxy.ts`, `app/layout.tsx` (`<ClerkProvider>`),
`app/sign-in/[[...sign-in]]/page.tsx`, en `components/map/SiteHeader.tsx`
(`<Show when="signed-in/-out">`, `<UserButton />`).

- **Rollen**: bijgehouden via Clerk `publicMetadata.role` (bv. `"admin"`) — geen
  Organizations, geen apart User-model. Rol toekennen (via de dedicated
  metadata-endpoint — een rechtstreekse `PATCH /users/<id>` met
  `public_metadata` in de body is inmiddels afgekeurd door Clerk):

  ```bash
  npx clerk@latest api /users/<user_id>/metadata -X PATCH -d '{"public_metadata":{"role":"admin"}}'
  ```

  Of via het [Clerk Dashboard](https://dashboard.clerk.com) → Users → gebruiker
  → Metadata → Public metadata.

- **Sessietoken bevat de rol**: het instance-niveau `session.claims` is
  aangepast (`clerk config patch`, zie git-historie) zodat elk sessietoken een
  `metadata`-claim meekrijgt die de publicMetadata van de gebruiker
  weerspiegelt — de backend hoeft dus geen aparte Backend-API-call te doen om
  de rol te kennen, enkel het token te verifiëren (JWKS).
- **Toegangscontrole**: leeft in de resource zelf (`lib/auth/require-admin.ts`,
  gebruikt door `app/(admin)/dashboard/**`), niet in middleware — Clerk's
  Core 3-richtlijn, want middleware-padmatching kan afwijken van hoe Next.js
  daadwerkelijk routeert.
- **Backend**: geeft zelf geen tokens uit en bewaart geen wachtwoorden. Elk
  admin-only endpoint (`app/api/deps.py` → `require_role("admin")` in de
  backend) verifieert het Clerk-sessietoken zelf (RS256 tegen Clerk's JWKS,
  `app/core/security.py`) — geen `CLERK_SECRET_KEY` nodig in de backend.

## Getest

De volledige flow (inloggen → dashboard → aanvraag aanmaken → shortlist van 3
samenstellen → publieke share-link) is end-to-end geverifieerd met een
tijdelijke Clerk-testgebruiker (`clerk impersonate`) — zie de sessiehistorie.
Testgebruiker en testdata zijn nadien weer verwijderd.

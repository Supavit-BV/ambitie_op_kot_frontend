# Ambitie op Kot — Frontend

Front-end voor het matchmaking-platform "Ambitie op Kot": een publieke,
interactieve ontmoetingskaart gecombineerd met besloten profielen/badges en
een admin-matchmaking-dashboard. Zie `../ambitie_op_kot_backend/docs/PROJECT_BRIEF.md`
voor de volledige projectcontext.

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** voor styling
- **MapLibre GL** (via `react-map-gl`) voor de kaart — open source, geen
  doorlopende API-kosten, tiles worden zelfgehost
- **Clerk** voor authenticatie (login, sessies, rollen) — zie [Auth](#auth)
- **Vitest** + **React Testing Library** voor unit/component-tests
- **Playwright** voor end-to-end tests
- **ESLint** + **Prettier** voor linting/formatting

De publieke kaart is de homepage (`/`). Login (Clerk), het rolgebaseerde
admin-dashboard, en de volledige matchmaking-flow (aanvraag → shortlist van
3 → publieke share-link) werken end-to-end. Zelf-service profielopbouw voor
gewone gebruikers (een "mijn profiel"-formulier) is nog niet gebouwd aan de
frontend-kant — de backend-endpoint (`PUT /api/v1/profiles/me`) bestaat al.

## Projectstructuur

```
app/
  page.tsx                          homepage = publieke kaart: hotspots, clustering, legenda, popups
  sign-in/[[...sign-in]]/           Clerk-inlogpagina
  shortlist/[token]/                publieke shortlist-weergave (secure link, geen login)
  (admin)/dashboard/                aanvragenlijst + nieuwe-aanvraag-formulier (rolgebaseerd)
  (admin)/dashboard/requests/[id]/  aanvraag-detail: shortlist-builder of -weergave
proxy.ts                            Clerk-middleware (sessie-context; toegangscontrole zit in de routes zelf)
components/          gedeelde/herbruikbare UI-componenten
components/map/      MapLibre-kaartcomponent, sidebar, filterbalk, header, legenda, popup
components/profile/  ProfileCard — herbruikt in shortlist-builder/-weergave (en later de kaart-popup)
components/dashboard/ NewRequestForm, ShortlistBuilder, ShortlistView
lib/api/             fetch-wrapper + endpoint-clients (hotspots, profiles, matchmaking)
lib/auth/            uitleg + snippets voor de Clerk-rolopzet (zie lib/auth/README.md), require-admin.ts
lib/map/             basemap-stijl, hotspot-kleuren, pmtiles-protocol-registratie
types/               gedeelde TypeScript-types
e2e/                 Playwright end-to-end tests
scripts/             build/dev-tooling (kopieert de MapLibre-workerbestanden)
public/tiles/        zelfgehoste Protomaps PMTiles-basemap (zie public/tiles/README.md)
public/fonts/        zelfgehoste basemap-lettertypes (zie public/fetch-basemap-assets.sh)
public/sprites/      zelfgehoste basemap-iconen (idem)
```

## De kaart

De kaart gebruikt **MapLibre GL** met een **zelfgehoste Protomaps PMTiles-basemap**
(`public/tiles/ghent.pmtiles`, zie [`public/tiles/README.md`](public/tiles/README.md)
om te regenereren) — geen tile-server-proces nodig, MapLibre praat er via
HTTP-range-requests rechtstreeks mee. Hotspots komen van `GET /api/v1/hotspots`
op de backend en worden client-side geclusterd (kleur per hotspot-type, aantal
per cluster, klik voor detail-popup).

De basemap-**labels en iconen** (lettertype-glyphs en sprite-iconen) worden
eveneens zelfgehost onder `public/fonts/` en `public/sprites/` — dat scheelt
per paginabezoek enkele requests naar `protomaps.github.io` (extra DNS/TLS-
overhead). Genereren:

```bash
./public/fetch-basemap-assets.sh
```

Niet ingebouwd in `predev`/`prebuild` (in tegenstelling tot de MapLibre-worker-
kopie) omdat het een ~14MB-download is die zelden verandert — eenmalig
uitvoeren volstaat.

**Belangrijk voor onderhoud:** `maplibre-gl` (sinds v6) is ESM-only en heeft onder
Turbopack (Next.js' bundler) een expliciete `setWorkerUrl()`-call nodig, anders
laadt de web-worker niet en blijft de kaart een lege grijze achtergrond tonen
zonder enige foutmelding. `scripts/copy-maplibre-worker.mjs` kopieert de
workerbestanden naar `public/maplibre/` (`predev`/`prebuild`), en
`lib/map/pmtiles-protocol.ts` registreert zowel de worker-URL als het
`pmtiles://`-protocol. Zie de comments daar voor de volledige uitleg — dit is
een reëel, nog open compatibiliteitsprobleem tussen `pmtiles` en recente
`maplibre-gl`-versies, geen lokale misconfiguratie.

## Lokaal draaien

### Zonder Docker

```bash
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:3010](http://localhost:3010).

### Met Docker

```bash
cp .env.example .env
docker compose up
```

Dit start de Next.js dev-server (met hot reload via een volume-mount) op
poort 3010. De backend (`ambitie_op_kot_backend`) draait apart — zie dat
repo voor de eigen `docker-compose.yml`, of combineer beide in een
overkoepelend compose-bestand.

## Environment-variabelen

Zie `.env.example`:

- `NEXT_PUBLIC_API_URL` — basis-URL van de FastAPI-backend, zoals de browser 'm ziet.
- `API_URL_INTERNAL` — optioneel; basis-URL die de Next.js-server zelf gebruikt
  voor server-side fetches (Server Components). Alleen nodig wanneer frontend
  en backend allebei via hun eigen docker-compose draaien — zie de comments in
  `docker-compose.yml` en `lib/api/client.ts`.
- `NEXT_PUBLIC_MAP_TILES_URL` — URL van het zelfgehoste Protomaps PMTiles-bestand.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` — Clerk-sleutels. Haal
  ze op met `npx clerk@latest env pull` (schrijft naar `.env.local`, nooit
  handmatig kopiëren of committen).

## Scripts

| Commando               | Omschrijving                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Dev-server                                                    |
| `npm run build`        | Productie-build                                               |
| `npm run start`        | Productie-server (na build)                                   |
| `npm run lint`         | ESLint                                                        |
| `npm run format`       | Prettier — schrijft wijzigingen weg                           |
| `npm run format:check` | Prettier — controleert zonder te schrijven                    |
| `npm run test`         | Vitest (unit/component)                                       |
| `npm run test:watch`   | Vitest in watch-mode                                          |
| `npm run test:e2e`     | Playwright end-to-end tests (start automatisch de dev-server) |

## Typed API-client

De backend genereert een OpenAPI-schema. Zodra dat schema stabiel is,
genereer je hier een typed client uit (bv. via `openapi-typescript` of
`orval`) in `lib/api/generated/`, en laat je alle API-calls via de wrapper
in `lib/api/client.ts` lopen zodat auth-headers en foutafhandeling
consistent blijven. Dit is nog niet geïmplementeerd in de skeleton-fase.

## Auth

Login loopt via **[Clerk](https://clerk.com)** (`@clerk/nextjs`), niet via een
zelfgebouwde JWT-flow — zie `lib/auth/README.md` voor de details en hoe je
jezelf de `admin`-rol geeft. Kort samengevat:

- `proxy.ts` initialiseert Clerk's sessie-context voor elke request.
- `components/map/SiteHeader.tsx` toont het person-icoon (→ `/sign-in`) voor
  uitgelogde bezoekers, en Clerk's `<UserButton />` voor ingelogde gebruikers.
- `app/(admin)/dashboard/page.tsx` checkt zelf `auth()` + `publicMetadata.role`
  en toont "Geen toegang" voor niet-admins — geen middleware-padmatching
  (Clerk's huidige richtlijn: auth-checks in de resource zelf, niet in
  middleware).
- De backend geeft zelf geen tokens uit en bewaart geen wachtwoorden.

Dit project is gekoppeld aan een eigen Clerk-app ("Ambitie op Kot", dev-
instance). Nieuwe teamleden: `npx clerk@latest link --app <app_id>` (vraag het
`app_id` na) en `npx clerk@latest env pull`.

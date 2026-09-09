# API-client

`client.ts` bevat een minimale fetch-wrapper die de bearer-token meestuurt
richting de FastAPI-backend.

Zodra de backend een stabiel OpenAPI-schema publiceert, genereer hier een
typed client uit (bv. via `openapi-typescript` of `orval`) in
`lib/api/generated/`, en laat de gegenereerde calls door `apiFetch`
lopen voor consistente auth-headers en foutafhandeling.

# Basemap-tiles (Protomaps PMTiles)

`ghent.pmtiles` is een zelfgehost vector-tile-archief (basemap: straten, gebouwen,
landgebruik) voor de regio Gent, gebaseerd op OpenStreetMap-data en gebouwd via
[Protomaps](https://protomaps.com). Het wordt hier lokaal geserveerd door Next.js
(`/tiles/ghent.pmtiles`); voor productie kan hetzelfde bestand naar de S3/R2-bucket
verhuizen — pas dan `NEXT_PUBLIC_MAP_TILES_URL` aan naar de volledige URL.

Het `.pmtiles`-bestand zelf staat niet in git (te groot voor een repo, en simpel te
regenereren). Regenereren:

```bash
# vereist de `pmtiles` CLI: https://github.com/protomaps/go-pmtiles/releases
./fetch-tiles.sh                                  # Gent (default bbox)
./fetch-tiles.sh 4.30,50.75,4.45,50.90 brussel     # andere regio
```

Data © OpenStreetMap contributors (ODbL). De attributie staat al in de kaartstijl
(`lib/map/basemap-style.ts`) — niet verwijderen.

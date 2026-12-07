# Floodlight

Groundhopping-Logbuch als Web-App fürs iPhone.

- **Grounds:** besuchte Stadien eintragen (Sportart, Spiel, Ergebnis, Zuschauer, Kapazität …), getrennt gezählt nach Fußball und anderen Sportarten
- **Karte:** alle besuchten Stadien auf einer zoombaren Straßenkarte, offene Stadien grau
- **Next Game:** Fußballspiele in der Nähe finden – nach Ort oder Standort, Datum, Mindestgröße des Stadions und Umkreis
- **Ergebnis abrufen:** beim Eintragen Spiel, Ergebnis und Wettbewerb automatisch übernehmen
- **Optionen:** Datenquellen, Standardwerte für Next Game, Backup, Zwischenspeicher

Die Daten liegen nur im Browser des jeweiligen Geräts (localStorage).

## Installation aufs iPhone

1. Settings → Pages → *Deploy from a branch* → Branch `main`, Ordner `/ (root)` → Save
2. Nach ca. 1 Minute ist die App unter `https://simkoh.github.io/floodlight/` erreichbar
3. In Safari öffnen → Teilen → **Zum Home-Bildschirm**

## Datenquellen

- Karte: © OpenStreetMap-Mitwirkende
- Spielpläne: ESPN (öffentliche Scoreboards, 1. und 2. Ligen vieler Länder, Pokale, Europapokal) und [OpenLigaDB](https://www.openligadb.de) (3. Liga, einige Regional- und Oberligen)
- Ortssuche: [Open-Meteo Geocoding](https://open-meteo.com)
- Stadiondaten: rund 110 große Stadien, Kapazitäten gerundet

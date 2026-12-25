# Nura Reels: der Motor

Produziert Instagram-Reels für **Nura Luxe Beauty** (1080 × 1920, 30 fps, deutsch gesprochen).
Aus einem Skript, einer ElevenLabs-Aufnahme und einer Szene in HTML/SVG/three.js wird ein MP4.
Keine KI-Bilder, keine Stockfotos: jedes Bild ist gezeichneter Code und damit wiederholbar.

## Der Gedanke

Jedes Reel besteht aus vier Entscheidungen. Verschieden wird die Reihe, weil sich keine davon
innerhalb von drei Reels wiederholen darf:

| Baustein | Frage | Beispiel |
| --- | --- | --- |
| Prinzip | Welche ökonomische Alltagswahrheit steckt drin? | Versunkene Kosten |
| Leistung | Was bietet das Studio dazu an? | Hautanalyse |
| Form | Wer erzählt? | Museumsführung |
| Bildwelt | Womit wird gezeichnet? | 3D-Spiegelschrank im Salonlicht |

Zu jedem Prinzip steht in `ideas.json` eine Fairness-Regel. Das Prinzip erklärt etwas, es wird
nicht gegen die Kundin benutzt: keine künstliche Verknappung, keine erzeugte Unsicherheit.

## Ein neues Reel

1. **Idee:** `npm run idea` schlägt drei Reels vor, die sich von den letzten drei unterscheiden.
2. **Skript:** `reels/NN-name/reel.json` anlegen (am besten von einem vorhandenen kopieren).
   60 bis 90 Wörter, kurze Sätze, Zahlen als Ziffern, Regie in eckigen Klammern.
   Dann `npm run lint`: prüft Klischees, Heilversprechen, Preise, abgelaufene Aktionen, Länge.
   **Erst danach Credits ausgeben.**
3. **Stimme** (ElevenLabs, Flow und Stimme stehen in `brand.json`): `creative_generate_speech` mit
   `eleven_v4`, eine Aufnahme. Datei als `voice.mp3`, die Wort-Zeitstempel als `words.json`:
   `{ "duration": 26.8, "words": [["Sagen", 0.153, 0.32], …] }`.
4. **Musik:** `creative_generate_in_flow`, `node_type: music`, `eleven_music_v2_5`,
   `duration_seconds` = Länge + 5, `lyrics_type: instrumental`. Datei als `music.mp3`.
   Geräusche liegen wiederverwendbar in `audio/sfx/`.
5. **Szene:** `reels/NN-name/scene.js` exportiert `async scene(tl)` und gibt `(t) => {}` zurück.
   Zeitpunkte nie als Sekunden schreiben, sondern über Wörter: `tl.at('Sternchen.')`.
   So bleibt alles synchron, auch wenn die Aufnahme sich ändert.
   Prüfen mit `engine/sheet.sh NN-name 6 0,2.5,5,…` (Kontaktabzug in `out/`).
6. **Ausgeben:** `npm run mix NN-name`, `npm run render NN-name`, `npm run post NN-name`.
   Ergebnis in `out/`: MP4, Cover, Caption. `out/` wird nicht eingecheckt, es ist jederzeit neu erzeugbar.

### Countdown-Fassungen

Hat ein Reel eine echte Frist, bekommt `reel.json` `variants`. Jede Fassung hat einen Posting-Tag und eine kurze
Zusatzaufnahme (`insert`), der Rest des Films bleibt gleich: `npm run render 03-kleingedrucktes@5-tage`.

| Fassung | Posten am | Pointe |
| --- | --- | --- |
| `@5-tage` | So 27.12.2026 | Sonntag mitgezählt, da haben wir zu. |
| `@4-tage` | Mo 28.12.2026 | Silvester mitgezählt. |

- Die Zahl der Tage wird aus `post` und `validUntil` gerechnet, nie getippt. `lint` vergleicht sie mit Stimme und Caption.
- Im Bild stehen immer auch die Daten, denn Instagram zeigt ein Reel noch Tage später.
- Nur am angegebenen Tag posten. Wird die Aktion verlängert, die Fassungen nicht mehr verwenden: Eine Frist, die keine ist, wäre irreführende Werbung.

Kosten der ersten drei Reels zusammen: rund 1.650 ElevenLabs-Credits, also etwa 550 pro Reel.

## Feste Regeln

- Bild 0 trägt schon den Hook, lesbar ohne Ton.
- Text bleibt zwischen y 250 und 1560, darunter liegt die Instagram-Oberfläche.
- Bedingungen eines Preises stehen lesbar im Bild, nicht nur in der Caption.
- Preise, Adresse, Öffnungszeiten nur aus `brand.json`. Läuft eine Aktion ab, meldet `lint` das Reel als Fehler.
- Medizinische Wirkung, Dauer und Haltbarkeit nur, wenn das Studio sie bestätigt hat.

## Aufbau

| Datei | Aufgabe |
| --- | --- |
| `brand.json` | Fakten, Leistungen, Preise mit Ablaufdatum, Stimme |
| `ideas.json` | Prinzipien, Formen, Bildwelten, fertige Kurzkonzepte |
| `engine/idea.mjs`, `lint.mjs` | Vorschlag und Textprüfung |
| `engine/timing.mjs` | eine Zeitachse für Ton und Bild, `holds` verlängern oder kürzen Pausen ohne neue Aufnahme, `variants` rechnen den Countdown |
| `engine/core.js`, `stage.html` | Farben, Untertitel, Bühne |
| `engine/endcard.js` | Schlusskarte: Salontapete wird zum Logo, Fakten aus `brand.json`, für alle Reels gleich |
| `engine/film.js` | Filmkamera für 3D-Reels: weiche Schatten, Tiefenschärfe, Bewegungsunschärfe (`--samples`, weniger = schnellere Vorschau) |
| `engine/mix.mjs` | Stimme, Musik (weicht der Stimme), Geräusche, −14 LUFS |
| `engine/render.mjs`, `sheet.sh`, `post.mjs` | MP4, Kontaktabzug, Cover und Caption |

Braucht Node, ffmpeg und ein global installiertes Playwright mit Chromium.

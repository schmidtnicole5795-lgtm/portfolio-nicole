# Portfolio Nicole Schmidt

Eine einfache Website (HTML, CSS und ein kleines Skript, keine Programmierung nötig) mit Startseite,
Projekten und Arbeitsproben. Schriften: Fraunces (Überschriften) und DM Sans (Text), lokal eingebunden.

## Öffnen in VS Code
1. VS Code öffnen → **Datei → Ordner öffnen…** → den Ordner `portfolio-nicole` wählen.
2. Erweiterung **Live Server** installieren (links auf das Erweiterungen-Symbol, „Live Server“ suchen).
3. Rechtsklick auf `index.html` → **Open with Live Server**. Die Seite öffnet sich im Browser und
   aktualisiert sich bei jeder Änderung automatisch.

## Was wo steht
| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Über mich, Leistungen, Erfahrung, Qualifikationen, Kontakt |
| `arbeitsproben/unterricht.html` | Unterrichtseinheit FSP + Arbeitsblatt |
| `arbeitsproben/recruiting.html` | Stellenanzeige, Sourcing-Nachrichten, Kandidatenprofil |
| `arbeitsproben/medical-writing.html` | Patienteninformation, Blogartikel, Übersetzung |
| `arbeitsproben/social-media.html` | Social Media als Quereinstieg: Redaktionsplan, Beispiel-Posts (Muster) |
| `arbeitsproben/webdesign.html` | Fallstudie Point of Physio mit Bildern (**Ausgangslage und Link ergänzen**) |
| `arbeitsproben/virtuelle-assistenz.html` | Leistungen, Arbeitsanweisung, E-Mail-Vorlage |
| `arbeitsproben/bildungskonzept.html` | PhysioBridge Germany mit Website- und Campus-Bildern |
| `arbeitsproben/eigenprojekte.html` | Horizon Talent, Livora, DWA DOMA |
| `assets/css/style.css` | Designsystem: Farben, Schriften, Abstände (ganz oben unter `:root` änderbar) |
| `assets/js/site.js` | Mobiles Menü, Bilder groß ansehen, Bewegung mit GSAP (Auftakt oben, Tiefe bei den Projekten) |
| `assets/js/vendor/` | GSAP 3.15 mit ScrollTrigger und SplitText (kostenlos, auch kommerziell) |
| `assets/img/projekte/` | Projekt-Screenshots (zugeschnitten, ohne Platzhalter) |
| `assets/img/` | Fotos (eigene Bilder hier ablegen) |
| `assets/docs/` | Lebenslauf als PDF |

## Noch zu tun
- **Point of Physio:** nach dem Launch den Link zur Website ergänzen.
- **Neue Bilder:** in `assets/img/projekte/` ablegen und in der Galerie eine Zeile wie bei den anderen Bildern ergänzen.
- **Social Media:** nach dem Launch echte Ergebnisse ergänzen.
- Alle Arbeitsproben lesen und in deine eigenen Worte bringen: es sind Entwürfe, die zeigen, wie du arbeitest.
  Patienten- und Kandidatennamen sind erfunden.


## Als PDF zum Anhängen
Seite im Browser öffnen → **Drucken** (Cmd+P) → **Als PDF sichern**, Hintergrundgrafiken einschalten.
Eine fertige Version liegt als `Portfolio_Nicole_Schmidt.pdf` bei.

## Online stellen (kostenlos)
- **Netlify Drop:** https://app.netlify.com/drop öffnen und den Ordner `portfolio-nicole` hineinziehen. Fertig, du bekommst einen Link.
- **GitHub Pages:** Ordner als Repository hochladen → Settings → Pages → Branch `main` wählen.
- Später eigene Domain, z. B. `nicole-schmidt.de`.

## Per E-Mail verschicken
Die Website lässt sich nur online so bedienen wie im Browser. Darum:
1. Portfolio online stellen (Netlify Drop, siehe oben) und den Link in die E-Mail und in den Lebenslauf schreiben.
2. Lebenslauf und `Portfolio_Nicole_Schmidt.pdf` zusätzlich als Anhang mitschicken, falls jemand nicht klickt.
Die HTML-Dateien selbst nicht anhängen: Viele Firmen-Postfächer blockieren sie oder zeigen sie ohne Bilder an.

## Bewegung
Wer in den Systemeinstellungen „Bewegung reduzieren“ eingeschaltet hat, sieht die Seite ohne Animation.
Lokal am besten mit Live Server öffnen (Doppelklick auf die Datei geht auch, dann ohne Schrift-Vorladen).


## Englische Version und Sprachumschalter
- Die englische Fassung liegt im Ordner `en/` (Startseite `en/index.html`, Unterseiten in `en/samples/`).
- Oben in der Navigation schaltet der Umschalter **DE | EN** auf die jeweils passende Seite der anderen Sprache um.
- Auf beiden Sprachversionen stehen beide Lebensläufe zum Download: `assets/docs/Lebenslauf_Nicole_Schmidt_2026.pdf` (Deutsch) und `assets/docs/CV_Nicole_Schmidt_2026_EN.pdf` (Englisch).
- PDF-Fassungen zum Anhängen: `Portfolio_Nicole_Schmidt.pdf` (Deutsch) und `en/Portfolio_Nicole_Schmidt_EN.pdf` (Englisch).
- Beim Veröffentlichen (Netlify Drop) einfach den ganzen Ordner hochladen; die englische Seite ist dann unter `/en/` erreichbar.

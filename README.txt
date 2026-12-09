KIEFERORTHOPAEDIE GELDERN - WEBSITE (mehrseitig, fuer Cloudflare Pages)
=======================================================================

Aufbau
  /                     Startseite (Deutsch)        /en/        Home (Englisch)
  /kinder/ ... /datenschutz/   alle deutschen Seiten
  /en/children/ ... /en/privacy/   alle englischen Seiten
  /invisalign/...       Invisalign-Unterseiten (DE) bzw. /en/invisalign/... (EN)
  style.css, app.js, logo.png   gemeinsame Dateien (werden vom Browser zwischengespeichert)
  sitemap.xml, robots.txt, 404.html, _headers
  fonts/                Schriftdateien (siehe fonts/README.txt)
  PLATZHALTER.txt       Liste aller noch offenen Platzhalter mit Seitenadresse

Veroeffentlichen (Cloudflare Pages)
  1. Workers & Pages > Create > Pages > Direct Upload: diesen Ordner (entpackt) hochladen.
  2. Domain verbinden (Annahme in dieser Version: https://www.kfo-geldern.de). Bei anderer Domain
     muss sie in allen Seiten, in sitemap.xml und robots.txt ersetzt werden (Suchen/Ersetzen).
  3. HTTPS erzwingen. Pretty URLs (/kinder/) funktionieren auf Cloudflare Pages automatisch.
  4. Alte Adressen der bisherigen Website per 301 auf die neuen Seiten umleiten (Datei _redirects),
     damit Google-Rankings erhalten bleiben. Dazu die Liste der alten URLs bereitstellen.
  5. Google Search Console einrichten (Domain verifizieren, sitemap.xml einreichen) und das
     Google-Unternehmensprofil pflegen. Name, Adresse, Telefon ueberall identisch schreiben.

SEO-Umsetzung in dieser Version
  - Jede Seite hat eine eigene Adresse, einen eigenen Titel, eine eigene Beschreibung und genau
    eine H1-Ueberschrift; kanonische Adresse und hreflang-Verweise Deutsch/Englisch.
  - Strukturierte Daten: Zahnarztpraxis (Startseite, Kontakt) und Brotkrumen-Navigation.
  - Sitemap mit allen 36 Seiten, Open-Graph-Angaben, noindex nur auf der 404-Seite.
  - Alle Menue- und Seitenlinks sind normale Links und fuer Suchmaschinen lesbar.
  - Alte #-Links (z. B. /#kinder) werden auf die neuen Adressen weitergeleitet.

Datenschutz-Checkliste vor dem Livegang
  [ ] Vertrag ueber Auftragsverarbeitung (Art. 28 DSGVO) zwischen Praxis und Mahdi Hasan abschliessen.
  [ ] Cloudflare-Datenverarbeitungszusatz (Customer DPA) im Cloudflare-Konto pruefen.
  [ ] Schriftdateien in fonts/ ablegen (sonst Standardschrift). KEINE Google-Fonts-Links einbauen.
  [ ] Cloudflare Web Analytics, Rocket Loader und andere Zusatzdienste aus lassen, sonst
      Datenschutzerklaerung anpassen.
  [ ] Datenschutzerklaerung und Impressum von Fachperson/Datenschutzbeauftragtem pruefen lassen.
      Pruefen: Datenschutzbeauftragter (ab 20 Personen mit staendiger Datenverarbeitung).
  [ ] Impressum ggf. ergaenzen: USt-IdNr., Berufshaftpflichtversicherung.
  [ ] Verzeichnis der Verarbeitungstaetigkeiten der Praxis um die Website ergaenzen.
  [ ] Hell/Dunkel-Umschalter speichert die Wahl nur bis zum Schliessen des Tabs (sessionStorage);
      das ist in der Datenschutzerklaerung beschrieben.
  [ ] Nutzung der Bezeichnung "Invisalign" mit Align Technology klaeren bzw. nur verwenden, wenn die
      Praxis Invisalign-Anbieter ist.

Inhalte
  - Platzhalter ersetzen (siehe PLATZHALTER.txt). Stellenanzeigen, Benefits, Verguetung bestaetigen.
  - Medizinische und versicherungsrechtliche Texte fachlich pruefen lassen.
  - Englische Texte von Muttersprachler pruefen lassen.
  - Schrift "Papyrus" (Titel) ist lizenzpflichtig: Lizenz/Webfont beschaffen oder Fallback belassen.
  - Formulare oeffnen das E-Mail-Programm (mailto); Cloudflare Pages fuehrt kein PHP aus.

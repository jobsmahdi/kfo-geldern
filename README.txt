KIEFERORTHOPAEDIE GELDERN - WEBSITE (Deployment auf Cloudflare Pages)
=====================================================================

Inhalt
  index.html     Komplette Website (Deutsch + Englisch) in einer Datei
  logo.png       Logo (transparent)
  _headers       Sicherheits-Header inkl. Content-Security-Policy (Cloudflare Pages)
  robots.txt
  fonts/         Hier die lokalen Schriftdateien ablegen (siehe fonts/README.txt)

Veroeffentlichen (Cloudflare Pages)
  1. Cloudflare-Dashboard > Workers & Pages > Create > Pages > Direct Upload.
  2. Diesen Ordner (entpackt) hochladen, Domain verbinden, HTTPS erzwingen.
  3. Seiten sind ueber #-Links erreichbar, z. B. /#kinder, /#en-kinder, /#invisalign.
  4. Die Formulare (Termin, Kontakt, Bewerbung) oeffnen das E-Mail-Programm (mailto).
     Cloudflare Pages fuehrt kein PHP aus; Dateianhaenge muessen daher im E-Mail-Programm
     angefuegt werden. Fuer direkten Versand waere ein Formular-Dienst mit AVV noetig; dann
     muss die Datenschutzerklaerung angepasst werden.

Datenschutz-Checkliste vor dem Livegang
  [ ] Vertrag ueber Auftragsverarbeitung (Art. 28 DSGVO) zwischen Praxis und Mahdi Hasan abschliessen.
  [ ] Cloudflare-Datenverarbeitungszusatz (Customer DPA) im Cloudflare-Konto akzeptieren/pruefen.
  [ ] Schriftdateien lokal ablegen (fonts/), sonst Standardschrift. KEINE Google-Fonts-Links einbauen.
  [ ] Cloudflare Web Analytics, Rocket Loader und andere Zusatzdienste deaktiviert lassen, sonst
      Datenschutzerklaerung anpassen und ggf. Einwilligung einholen.
  [ ] Datenschutzerklaerung und Impressum von Fachperson/Datenschutzbeauftragtem pruefen lassen.
      Pruefen: Bestellung eines Datenschutzbeauftragten (ab 20 Personen mit staendiger Datenverarbeitung).
  [ ] Impressum ergaenzen, falls zutreffend: USt-IdNr., Berufshaftpflichtversicherung (Name, Anschrift,
      Geltungsbereich).
  [ ] Verzeichnis der Verarbeitungstaetigkeiten der Praxis um die Website ergaenzen.
  [ ] Karte: OpenStreetMap wird erst nach Klick geladen; Adresse wird ueber Nominatim gesucht.
  [ ] Invisalign ist eine Marke von Align Technology: Nutzung der Marke/Bezeichnung mit Align abstimmen
      bzw. nur verwenden, wenn die Praxis Invisalign-Anbieter ist.

Inhalte pruefen lassen
  - Platzhalter (gestrichelt markiert) ersetzen: Portraetfoto, Team, Qualifikationen, Preise,
    Ratenzahlung, Ueberweisungsregel, Barrierefreiheit, Dauer des ersten Termins.
  - Stellenanzeigen, Benefits und Verguetung von der Praxis bestaetigen lassen.
  - Medizinische und versicherungsrechtliche Texte (Kosten, FAQ, Invisalign) fachlich pruefen lassen.
  - Schrift "Papyrus" (Titel) ist lizenzpflichtig: Lizenz/Webfont beschaffen oder Fallback belassen.

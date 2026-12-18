# Preventivo radiante

Web app installabile (PWA) per un preventivo di massima di impianti a pavimento radiante:
stanze e m², corridoio, posizione del collettore, potenza in kW, nuova costruzione o
ristrutturazione (sistema Spider). Calcola circuiti, collettori, metri di tubo e distinta
materiali, con export PDF e CSV.

## Struttura

- `index.html`: interfaccia e motore di calcolo (funzione `calc`, tra i commenti `motore di calcolo`)
- `manifest.webmanifest`, `sw.js`, `icons/`: installazione su telefono e uso offline
- `vendor/`: jsPDF 2.5.1 e jspdf-autotable 3.8.2 (licenza MIT), inclusi per funzionare offline

Sito statico: nessun build. Per provarlo in locale: `python3 -m http.server` e aprire http://localhost:8000.
A ogni rilascio aggiornare `VERSION` in `sw.js`.

## Ipotesi di calcolo (v0, da confermare con l'ufficio tecnico)

- Superficie utile: m² × 0,90 (bagni 0,85, corridoio 0,95)
- Passo 15 cm, 10 cm nei bagni e sopra 80 W/m² sulla superficie utile
- Circuito max 100 m (tubo 16–17 mm), 70 m (Spider Slim, tubo 12 mm)
- Max 12 vie per collettore, sfrido 5%
- Ristrutturazione: Spider Standard R979SY101 da 45 mm disponibili, altrimenti Spider Slim R979SY005

Tutti i parametri sono modificabili nell'app ("Parametri tecnici").
Codici e confezioni dal catalogo Giacomini Svizzera 2026/27:
collettori R553FZY002–012 (1"×B.18), cassette R500Y221–224, pannelli R979TGY003 (conf. 11,20 m²),
Spider R979SY101 (13,44 m²) e R979SY005 (15,84 m²), tubo R996TY552/533/554 (17×2, rotoli 600/240/100 m),
tubo R978Y175/172 (12×1,5), adattatori R179MX034 e R179X055, striscia K369AY021, testa R473X221.
Il catalogo non contiene prezzi: si importano nell'app da un listino CSV (codice;prezzo).

## Prossimi passi

2. Lettura planimetria DWG/PDF
3. Piano di posa dal DWG

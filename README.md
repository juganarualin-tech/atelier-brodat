# Atelier Brodat 3.2 — Studio de personalizare

Site static independent, cu identitate Gold Signature, logo original, video local, 15 pagini HTML și 11 tipuri generice de textile. Nu folosește catalogul comercial WooCommerce și nu trimite vizitatorul către magazinul vechi. Produsele sunt machete SVG orientative, nu fotografii sau garanții de stoc. Materialele, mărimile și culorile sunt preferințe pentru ofertare, supuse confirmării atelierului.

## Publicare în proiectul existent
1. Extrage arhiva. Încarcă fișierele din rădăcină și folderul `public` cu structura păstrată în GitHub (`juganarualin-tech/atelier-brodat`). Înlocuiește fișierele existente. `public/assets/products.json` este gol intenționat; catalogul vechi nu mai este utilizat.
2. Commit changes. Render Static Site: branch `main`, Root Directory gol, Build Command `echo "Static website ready"`, Publish Directory `public`.
3. Verifică noua versiune pe adresa Render și folosește Ctrl+F5 dacă browserul păstrează resurse vechi. Nu modifica domeniul original înainte de validare.

## Configurator
Alege tipul, culoarea (inclusiv personalizată), materialul, mărimea/dimensiunea, tehnica, cantitatea, poziția și textul. Logo PNG/JPG/WebP de maximum 5 MB poate fi previzualizat și inclus în macheta SVG. Pozițiile spate/verso sunt doar schematic reprezentate, nu simulări ale părții din spate. Nu se calculează prețuri automate.

## Cereri de ofertă și fișiere
Site-ul nu include server de recepție a fișierelor sau de trimitere a e-mailurilor. Logo-ul rămâne în browser; la continuarea către ofertă se încearcă transferul local prin IndexedDB, iar detaliile prin sessionStorage. Dacă stocarea locală este blocată, selectează din nou fișierul în formular. În ofertă se pot selecta și PDF-uri (fără previzualizare). Atașamentul poate fi eliminat. Fișierul .eml descărcabil include cererea și atașamentul; deschiderea ca mesaj editabil depinde de clientul de e-mail. Alternativ, folosește butonul pentru e-mail și atașează fișierul manual. Nicio cerere nu este transmisă automat. Nu include date sensibile în fișiere; pentru ștergerea stocării locale, folosește butonul de eliminare sau setările browserului.

## Catalog unic
Acasă, Produse, Broderie, Serigrafie și Favorite folosesc aceeași listă de 11 tipuri generice. Serigrafia afișează 9 tipuri (ecusoanele și prosoapele sunt rezervate broderiei). Cardurile merg direct la configurator cu produsul și, când se aplică, tehnica selectată. Fișierele cu nume versionate previn reutilizarea scripturilor vechi din cache. Importul catalogului comercial este dezactivat.

## Verificare 3.2
Sintaxa JavaScript verificată cu Node. Randarea în Chromium cu HTML și scripturi locale: 11 carduri unice pe Acasă, Produse și Broderie, 9 pe Serigrafie; dimensiuni identice, filtre, favorite, afișare mobilă, preselectare configurator și încărcare logo verificate. Navigarea HTTP completă este blocată în mediul de testare; verifică după publicare.

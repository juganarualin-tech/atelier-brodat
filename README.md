# Atelier Brodat 3.1 — Studio de personalizare

Site static independent, cu identitate Gold Signature, logo original, video local, 15 pagini HTML și 11 tipuri generice de textile. Nu folosește catalogul comercial WooCommerce și nu trimite vizitatorul către magazinul vechi. Produsele sunt machete SVG orientative, nu fotografii sau garanții de stoc. Materialele, mărimile și culorile sunt preferințe pentru ofertare, supuse confirmării atelierului.

## Publicare în proiectul existent
1. Extrage arhiva. Încarcă fișierele din rădăcină și folderul `public` cu structura păstrată în GitHub (`juganarualin-tech/atelier-brodat`). Înlocuiește fișierele existente. `public/assets/products.json` este gol intenționat; catalogul vechi nu mai este utilizat.
2. Commit changes. Render Static Site: branch `main`, Root Directory gol, Build Command `echo "Static website ready"`, Publish Directory `public`.
3. Verifică noua versiune pe adresa Render și folosește Ctrl+F5 dacă browserul păstrează resurse vechi. Nu modifica domeniul original înainte de validare.

## Configurator
Alege tipul, culoarea (inclusiv personalizată), materialul, mărimea/dimensiunea, tehnica, cantitatea, poziția și textul. Logo PNG/JPG/WebP de maximum 5 MB poate fi previzualizat și inclus în macheta SVG. Pozițiile spate/verso sunt doar schematic reprezentate, nu simulări ale părții din spate. Nu se calculează prețuri automate.

## Cereri de ofertă și fișiere
Site-ul nu include server de recepție a fișierelor sau de trimitere a e-mailurilor. Logo-ul rămâne în browser; la continuarea către ofertă se încearcă transferul local prin IndexedDB, iar detaliile prin sessionStorage. Dacă stocarea locală este blocată, selectează din nou fișierul în formular. În ofertă se pot selecta și PDF-uri (fără previzualizare). Atașamentul poate fi eliminat. Fișierul .eml descărcabil include cererea și atașamentul; deschiderea ca mesaj editabil depinde de clientul de e-mail. Alternativ, folosește butonul pentru e-mail și atașează fișierul manual. Nicio cerere nu este transmisă automat. Nu include date sensibile în fișiere; pentru ștergerea stocării locale, folosește butonul de eliminare sau setările browserului.

## Teste
Sintaxă JavaScript verificată cu Node. În Chromium, folosind paginile și scripturile injectate local (navigarea HTTP blocată de mediu), s-au verificat cele 11 carduri, alegerea produsului/materialului/mărimii, afișarea logo-ului, lățimea pe mobil și descărcarea EML cu atașament identic binar. Transferul între pagini prin IndexedDB și publicarea HTTP necesită testare pe Render.

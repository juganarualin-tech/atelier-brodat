# Atelier Brodat 2.5 – Electric Studio · Logo original

Paletă modernă: albastru electric, violet, alb și verde lime; tipografie sans-serif și carduri rotunjite.

Proiect static, responsive, independent de magazinul existent. Nu modifică domeniul atelierbrodat.ro sau baza de date a magazinului.

## Test local

Din folderul proiectului: `python -m http.server 8000 --directory public`, apoi deschide `http://localhost:8000`.

## GitHub și Render

1. Creează un repository **nou**, `atelier-brodat-v2` (nu INFO24).
2. Încarcă folderul `public` integral și fișierele `README.md`, `render.yaml` la rădăcina repository-ului, apoi Commit changes.
3. În Render alege New → Static Site, conectează repository-ul, branch main. Root Directory gol; Build Command `echo "Static website ready"`; Publish Directory `public`. Alternativ, New → Blueprint poate folosi `render.yaml`.
4. Publică și deschide URL-ul atribuit de Render. Nu schimba DNS-ul domeniului existent până la aprobarea redesignului.

## Ce funcționează

- 11 categorii reale, căutare, filtre broderie/serigrafie, favorite locale.
- Simulator SVG cu 5 tipuri de produs, culoare, text, logo local PNG/JPG/WebP și export SVG.
- Cerere de ofertă: validare în browser, pregătirea unui e-mail (mailto) și copiere. Nu există server de e-mail; clientul trimite efectiv mesajul din aplicația de mail. Atașamentele trebuie adăugate manual. Logo-ul nu este transmis sau salvat pe server.
- Linkuri către categoriile, contul, coșul și paginile juridice din magazinul existent; link WhatsApp pe numărul de telefon public, disponibilitatea contului WhatsApp nu este confirmată.
- Date de contact și informații despre servicii preluate din pagina principală și politica de livrare a atelierbrodat.ro, consultate la 7 decembrie 2026.

## Înainte de lansarea pe domeniul propriu

Acesta este un prototip de interfață, nu un înlocuitor complet WooCommerce. Nu sincronizează produse, prețuri, variante, stocuri, conturi, plăți sau comenzi. Catalogul afișează categorii, nu SKU-uri. Ilustrațiile SVG sunt realizate pentru concept și nu reprezintă fotografii ale produselor reale. Logo-ul original a fost furnizat de utilizator și este inclus local în `public/assets/logo-atelier-brodat.webp`; au fost eliminate doar marginile transparente pentru afișare. Antetul, subsolul și faviconul folosesc această identitate. Cele două imagini de prezentare sunt URL-uri existente pe site-ul original; încărcarea lor depinde de serverul sursă și dreptul de reutilizare trebuie confirmat înainte de lansare. Dacă nu se încarcă, interfața păstrează fundalul decorativ. Unele pagini ale magazinului au blocat verificarea automată; testați linkurile în browser. Pentru un magazin complet, integrați noua interfață într-o temă WooCommerce ori prin API, cu acces autorizat la magazin și testare pe staging.

## Fotografia principală
Fotografie ilustrativă: Anastasia Nagibina, Pexels, https://www.pexels.com/photo/colorful-t-shirts-hanging-on-garment-rack-29996216/ . Licență: https://www.pexels.com/license/ . Nu este o fotografie a produselor sau atelierului propriu. Imaginea este solicitată de browser de la CDN Pexels, cu revenire automată la ilustrația SVG dacă nu se încarcă. Accesul live la CDN nu a putut fi confirmat în mediul de lucru. Pentru găzduire locală, descarcă fotografia din pagina Pexels, salveaz-o ca `public/assets/hero-photo.jpg` (format JPEG) și în `public/index.html` schimbă atributul `src` al elementului cu id `heroPhoto` la `assets/hero-photo.jpg`. Poți înlocui fotografia cu una proprie, cu drepturi de utilizare.

## Versiunea 2.4 — carusele cu produse din magazin

Trei carusele inițiale (tricouri clasice, polo, pulovere), alte 8 categorii prin selector. Date publice din WooCommerce Store API, maximum 12 produse per categorie la accesare, cu fotografia originală (prima imagine furnizată de API) și link direct. Fără chei API; magazinul trebuie să permită accesul public și CORS pentru domeniul de previzualizare. API-ul nu a putut fi accesat în mediul de testare. În caz de eroare, 12 denumiri reale și linkuri identificate pe paginile de categorii ale magazinului la 7 decembrie 2026 sunt afișate ca selecție de rezervă (fără fotografii verificate); celelalte categorii au link către magazin. Nu sunt afișate prețuri sau stocuri fictive. Site-ul original gestionează cumpărarea.

### Import de rezervă cu fotografiile originale (recomandat dacă API-ul este blocat)
1. În WordPress, Produse → Toate produsele → Export. Exportă numai date publice de catalog, inclusiv ID, Nume, Tip, Publicat, Vizibilitate în catalog, Categorii și Imagini, fără date de clienți sau metadate private. Nu încărca fișierul CSV original în GitHub.
2. Din directorul proiectului rulează `python tools/import_catalog.py calea-catre-export.csv` (Python 3). Scriptul acceptă anteturi standard engleză și română, produse publicate (`Published`/`Publicat` = 1), și categoriile din site. Verifică numărul de produse raportat. Dacă exportul are alte anteturi, adaptează scriptul. Linkurile folosesc permalinkul exportat, dacă există, altfel ID-ul WordPress. Testează linkurile și URL-urile imaginilor.
3. Încarcă în GitHub fișierul rezultat `public/assets/products.json` (înlocuiește fișierul gol). Exportul local are prioritate pentru categoriile populate și trebuie actualizat periodic manual. Fotografiile rămân găzduite pe serverul original. Confirmă că ai dreptul de afișare și că serverul permite încărcarea lor de pe noul domeniu.
4. Opțional, trimite exportul CSV pentru conversie în loc să rulezi scriptul.

Site-ul rămâne Static Site; setările Render sunt neschimbate. Nu este necesară mutarea domeniului.

## Versiunea 2.5 — chenare uniforme

Caruselele au zone foto pătrate, fundal alb, margini identice și imagini centrate cu `object-fit: contain` (fără tăiere sau deformare). Denumirile au trei rânduri rezervate, iar linkurile sunt aliniate. Numele integral este păstrat în link și în atributul title. Dimensiunea fizică a produsului în fotografie poate varia în funcție de marginile din fotografia originală. Nu s-au modificat sursele catalogului sau setările Render. Pentru actualizarea unui proiect existent, înlocuiți numai `public/style.css`, `public/collections.js` și `public/index.html`; păstrați eventualul catalog importat.

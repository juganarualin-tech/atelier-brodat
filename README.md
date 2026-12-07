# Atelier Brodat 2.8 – Site independent, cu pagini proprii

Versiune statică pentru solicitări de ofertă. Logo original și designul auriu, negru și alb cald. Toate paginile sunt locale, fără redirecționări către vechiul magazin și fără API-uri sau imagini încărcate de pe acesta.

## Pagini
15 fișiere HTML: Acasă, Broderie, Serigrafie, Produse, Categorie (11 categorii prin parametru `id`), Produs (detalii prin parametrii `categorie` și `id`), Pentru firme, Personalizare, Cere ofertă, Contact, Despre noi, Favorite, Livrare și retur, Termeni și condiții, Confidențialitate/GDPR. Categoriile și produsele se deschid în pagini proprii; linkurile din meniu și subsol sunt interne. Contactul prin telefon, e-mail, WhatsApp și hartă rămâne disponibil; WhatsApp nu a fost verificat. Formularele pregătesc un e-mail, nu îl trimit automat. Favoritele și machetele sunt locale în browser.

## Fotografii
În `public/assets/atelier/` se află 5 imagini decupate din captura paginii originale furnizată de proprietar. Imaginea de serigrafie din captura inițială (796 × 500 px) înlocuiește fotografia stock; apare pe pagina Serigrafie și în prezentarea serviciilor. Celelalte imagini (300 × 164 px) sunt fragmente din galeria vizibilă în captură. Nu sunt fișierele originale la rezoluție completă. Pot fi înlocuite cu fotografiile originale din backup, păstrând numele fișierelor WebP. Nu există dependență de CDN-ul extern sau vechiul server pentru fotografii.

## Catalog real și import
Momentan 36 de modele confirmate din trei categorii, fără fotografii individuale recuperate. Celelalte 8 categorii sunt navigabile și oferă solicitare de ofertă până la import. Nu sunt inventate produse, prețuri, stocuri sau fotografii asociate unor modele. Imaginile de categorie sunt ilustrații marcate, până când există fotografii locale.
1. În WooCommerce: Produse → Toate produsele → Export. Exportă numai datele publice ale produselor (ID, Nume, Tip, Publicat, Vizibilitate, Categorii, Imagini, SKU, descriere); fără clienți, comenzi, parole, chei API sau metadate private.
2. Copiază folderul `wp-content/uploads` din backup/managerul de fișiere, păstrând structura directoarelor. Nu publica backup-ul sau CSV-ul brut în GitHub.
3. Cu Python 3 și Pillow (`python -m pip install Pillow`), rulează din rădăcina proiectului: `python tools/import_catalog.py export.csv /cale/catre/uploads`. Importul creează `public/assets/products.json` și copii WebP în `public/assets/catalog/`. Verifică raportul pentru categorii nemapate și imagini lipsă. Scriptul nu accesează rețeaua și nu scrie în magazinul vechi.
4. Încarcă numai fișierele publice rezultate. Verifică datele și drepturile de utilizare înainte de publicare. Pentru imagini mari, verifică dimensiunea totală a repository-ului.

## Actualizare GitHub + Render
În repository-ul existent `atelier-brodat`, Add file → Upload files. Trage `public`, `tools`, `README.md`, `render.yaml` la rădăcină (nu arhiva ZIP). Commit. Nu crea alt serviciu. Render Static Site: branch main, Root Directory gol, Build Command `echo "Static website ready"`, Publish Directory `public`. Auto-Deploy sau Manual Deploy → Deploy latest commit. Nu schimba încă DNS-ul.

## Verificări
Sintaxa JS, existența destinațiilor linkurilor locale și a resurselor, lipsa linkurilor către vechiul domeniu și a imaginilor externe au fost verificate. Teste Chromium pe 1440 și 390 px cu fișiere HTML/CSS/JS încărcate direct în browser, datele catalogului local furnizate în test și navigarea simulată: 36 de modele, 11 categorii, căutare, detalii, formular precompletat, simulator, imagini locale, filtru serigrafie. Navigarea HTTP completă nu a putut fi testată din cauza restricțiilor mediului. Verifică pe Render după actualizare.

## Înainte de înlocuirea domeniului
Acesta nu este încă magazin cu coș, conturi, plăți și administrare comenzi; nu sunt implementate variante, stocuri sau sincronizare. Este un catalog de ofertare. Paginile Termeni și GDPR sunt explicit preliminare, iar Livrare și retur sintetizează condițiile publice existente și necesită aprobare. Completează catalogul și fotografiile, validează politicile juridice, integrează fluxul comercial dacă este necesar, pregătește SEO și redirecționări 301 interne pentru vechile URL-uri, testează domeniul și păstrează backup-ul integral. Nu publica date private.

## Video homepage – Gold Signature
Videoclipul furnizat de proprietar este inclus local în `public/assets/video/broderie.mp4`, optimizat H.264 / faststart, fără audio (sursa nu are pistă audio). Coperta este un cadru din video. Redarea pornește automat fără sunet dacă browserul permite și utilizatorul nu preferă mișcare redusă; există controale native pentru pauză și redare. Nu depinde de YouTube sau de site-ul vechi. Paleta interfeței este auriu, negru și alb cald; culorile produselor reale și ale fotografiilor nu sunt alterate.

Verificare 2.8: sintaxa JavaScript, destinațiile locale din cele 15 pagini HTML, redarea videoclipului (19,69 s) și afișarea homepage-ului cu cele 11 categorii pe 1440 și 390 px au fost verificate în Chromium folosind resurse încorporate și catalog local simulat. Nu s-au observat erori JavaScript sau depășiri orizontale. Testul HTTP complet a fost blocat de mediul de testare. Verifică redarea video după deploy.

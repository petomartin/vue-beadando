# Vue Projektkezelő Alkalmazás

**Projektkezelő alkalmazás**, amelyben a felhasználó új projekteket adhat hozzá, szerkesztheti és törölheti azokat.  
Az adatok a **LocalStorage-ben** kerülnek tárolásra, így az alkalmazás újratöltése után is megőrzi a táblázatban rögzített adatokat.

Funkciók
-Új projekt hozzáadása
-Projektek listázása táblázatban
-Projektek keresése és szűrése
-Projektek szerkesztése és törlése
-Validáció (név kötelező, költségvetés > 0)
-Adatok mentése LocalStorage-ba

Az alkalmazás a http://localhost:3000 címen érhető el.

## Használt technológiák

- [Vue 3](https://vuejs.org/) (Composition API)
- [Pinia](https://pinia.vuejs.org/) – állapotkezelés
- [TailwindCSS](https://tailwindcss.com/) – stílusozás
- [Vite](https://vitejs.dev/) – fejlesztői szerver és build eszköz
- [Vitest](https://vitest.dev/) – tesztelés

---

## Telepítés és futtatás

Alkalmazás klónozása:

```bash
git clone <repo-url>
cd vue-beadando
```

Függőségek telepítése:

```bash
npm install
```

Fejlesztői szervez futtatása:

```bash
npm run dev
```

### Docker használata

Docker image buildelése:

```bash
docker build -t vue-app .
```

Konténer futtatása:

```bash
docker run -it -p 3000:3000 vue-app
```

## Alkalmazás struktúra

### components mappa

Navbar.vue: Egy navigációs sávot jelenít meg a projektkezelő alkalmazásban, linkekkel az új projekt hozzáadásához és a projektek listájához.

ProjectEditForm.vue: Egy űrlapot biztosít a meglévő projekt adatainak szerkesztésére és mentésére.

ProjectForm.vue: Egy űrlapot biztosít új projekt létrehozásához és mentéséhez.

ProjectList.vue: A projekteket listázza, keresési és szűrési lehetőségekkel, valamint lehetővé teszi a projektek szerkesztését és törlését.

ProjectTable.vue: Táblázatban jeleníti meg a projektek adatait, formázott dátummal és költségvetéssel, valamint műveleti gombokkal.

AppTextInput.vue: Egy újrafelhasználható bemeneti mező vagy szövegterület komponenst biztosít labellel és formázással.

### composables mappa

useFilters.js: Egy újrafelhasználható logikai modul, amely keresést és szűrést biztosít a projektekhez név, leírás, dátum vagy költségvetés alapján.

useProjectForm.js: Kezeli az űrlap logikáját új projektek létrehozásához és meglévők szerkesztéséhez, validációval és LocalStorage frissítéssel.

useProjectStorage.js: Pinia store, amely a projektek adatait kezeli, és gondoskodik azok mentéséről és betöltéséről a LocalStorage-ból.

useValidation.js: Egyszerű értesítési logikát biztosít a toast üzenetek megjelenítésére (siker, hiba, információ).

### router

index.js: A vue-router konfigurációja. Alapértelmezett kezdőoldala a ProjectFormView (/uj-projekt). Az útvonalakhoz tartozó nézetfájlok a views/ mappában találhatók.

### types

project.js: Meghatározza a Project típust (id, name, description, startDate, budget).

### utils

projectHelper.js: Segédfüggvények dátum és költség formátumhoz, felhasználó által megadott adatok ellenőrzéséhez.

## Tesztek

Unit tesztek, amelyek a projekthez tartozó logika és store működését ellenőrzik (pl. érvényes név/költség, projektek hozzáadása/módosítása/törlése). A felhasználó a teszteket a projekt gyökeréből a következő paranccsal tudja futtatni:

```bash
npm run test
```

# Notice du Montpellier Business Plan

- Adresse du site : https://bicmontpellier.github.io/notice-mbp/
- Administration : https://bicmontpellier.github.io/notice-mbp/admin/. Mode d'emploi : [GUIDE-ADMIN.md](GUIDE-ADMIN.md)

Construit avec Eleventy sur le modèle du site SECO. Chaque modification de la branche `main`, y compris depuis l'administration, republie le site en une à deux minutes. `src/assets/style.css` est celui de SECO, sans changement ; `src/assets/mbp.css` ajoute la couleur violette et la mise en page de lecture.

## Liens d'aide depuis le logiciel

L'adresse d'un chapitre reprend l'identifiant de la rubrique dans le logiciel :

`https://bicmontpellier.github.io/notice-mbp/` + identifiant + `/`

Exemples : `/products/`, `/sales/`, `/treasury/`, `/corporate-tax/`. Une section s'ouvre avec son ancre : `/products/#products-la-facturation-recurrente`.

Les anciens liens de la notice d'une seule page (`…/#products`) sont redirigés vers la bonne page.

## Tester sur un ordinateur

`npm ci` puis `npm start`.

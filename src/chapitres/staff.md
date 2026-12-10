---
title: "Le personnel"
menu: "Personnel"
theme: ressources
ordre: 90
resume: "Créer les postes, puis les pourvoir mois par mois."
consultatif: false
---
À partir de cette rubrique, et pour plusieurs de celles qui suivent, le logiciel vous demande une répartition analytique des dépenses, c'est-à-dire d'affecter chaque dépense à un département. Quatre départements sont proposés : Administration et gestion, Commercial, Production, Recherche et Développement.

Cette répartition analytique sert deux objectifs. Elle permet d'obtenir une présentation anglo-saxonne du compte de résultat et de la trésorerie, les rubriques Pertes et profits et Cash flow. Elle vous permet surtout de retrouver facilement l'effort financier consenti par département, et d'évaluer rapidement l'assiette d'un crédit d'impôt.

La gestion du personnel se fait en deux temps : vous créez d'abord les postes, puis vous les pourvoyez.

## Créer un poste

Cliquez sur « créer un poste » et renseignez les champs de la fenêtre qui s'ouvre.

**Le nom du poste** : assistant administratif, chercheur, commercial, développeur. Vous pouvez indiquer le nom de la personne qui l'occupe, ou un nom générique pour plusieurs salariés exerçant la même tâche.

> **NB** Dans ce second cas, toutes les personnes occupant ce poste auront la même rémunération dans la simulation. Si les salaires diffèrent, créez des postes distincts.

Trois statuts particuliers vous sont ensuite proposés. Un poste ordinaire n'entre dans aucun d'eux :

- **JEI** : jeune entreprise innovante. Concerne les personnels majoritairement dédiés à la recherche et au développement, dans les entreprises bénéficiant de ce statut ;
- **TNS** : travailleur non salarié, en général les dirigeants de SARL ;
- **Gratification** : pour gérer l'emploi de stagiaires.

Vous affectez ensuite le poste à un département, puis vous ajustez si nécessaire les taux de charges patronales et salariales, pré-remplis avec les valeurs par défaut de 45 % et 22 %.

Enfin, vous renseignez le salaire brut mensuel pour chacune des années du business plan.

![Capture 9.1 : Création d'un poste, tous les champs de la fenêtre](/fichiers/c9_1.webp)

## Le statut JEI et sa date de fin

Lorsque vous cochez le statut JEI, le logiciel vous demande de déterminer la date de fin du statut.

Sur un business plan de trois ans portant sur une création d'activité, le statut ne s'achèvera généralement pas pendant la durée du prévisionnel : vous indiquez alors « aucune ». Si en revanche la date de fin tombe au milieu de votre prévisionnel, sélectionnez l'année concernée.

> **Important** Le taux de charges patronales que vous renseignez pour un poste JEI est celui qui s'appliquera à la fin du statut. Le logiciel bascule automatiquement sur ce taux à partir de l'année de fin que vous avez indiquée.

## La gestion des charges liées au personnel

Depuis la page d'accueil de la rubrique Personnel, une entrée dédiée vous permet d'ajuster les paramètres de charges qui s'appliquent à l'ensemble de vos postes :

- **le forfait pour charges du gérant non salarié**, applicable la première année ;
- **le taux moyen de charges du gérant non salarié**, pour les années suivantes ;
- **le taux de charges patronales JEI**, appliqué tant que le statut court ;
- **la périodicité de décaissement des charges sociales**, mensuelle ou trimestrielle.

> **Important** La périodicité de décaissement n'a aucun effet sur votre compte de résultat, mais un effet direct sur votre trésorerie. Un décaissement trimestriel décale la sortie et lisse la courbe. Vous en verrez l'effet dans la rubrique [Trésorerie](/treasury/).

> **NB** Les taux de charges applicables aux gérants non salariés et aux jeunes entreprises innovantes évoluent au fil des lois de finances. Vérifiez les valeurs en vigueur au moment où vous bâtissez votre prévisionnel.

![Capture 9.2 : Gestion des charges liées au personnel, les quatre paramètres](/fichiers/c9_2.webp)

## Pourvoir un poste

Une fois le poste créé, aucune dépense n'y est encore associée : personne ne l'occupe.

Pour le pourvoir, passez en saisie sur une période et renseignez l'équivalent temps plein, ou ETP, pour chaque mois.

- 1 pour une personne à temps plein ;
- 0,5 pour un mi-temps ;
- 2 si deux personnes occupent ce poste à temps plein.

Pour projeter une embauche en cours d'année, laissez l'ETP à zéro sur les mois précédant l'arrivée.

L'icône de ventilation vous permet de renseigner l'ETP sur l'ensemble de l'année en une seule opération.

> **Important** Dans cette rubrique, la ventilation projette la valeur saisie sur chacun des mois de l'année. Elle ne la répartit pas linéairement, comme c'est le cas ailleurs dans le logiciel. Saisir 1 vous donne donc un temps plein sur douze mois, et non un douzième d'ETP par mois.

De retour en vue globale, le tableau affiche l'ETP de l'année, le salaire brut mensuel et le coût annuel chargé pour l'entreprise.

> **NB** À salaire brut identique, le coût chargé d'un poste JEI est inférieur à celui d'un poste ordinaire. La comparaison des deux lignes dans le tableau rend l'effet du statut immédiatement lisible.

![Capture 9.3 : Saisie des ETP mois par mois, avec l'ETP moyen en dernière colonne](/fichiers/c9_3.webp)

## Les commissions

Le type de commission ne peut pas être renseigné à la création du poste : il faut que celui-ci existe au préalable.

Une fois le poste créé, cliquez sur le crayon pour le modifier et lui affecter des commissions. Celles-ci s'expriment en pourcentage du chiffre d'affaires réalisé, et se calculent :

- soit sur le chiffre d'affaires total généré par l'entreprise ;
- soit sur le chiffre d'affaires lié à un produit particulier.

Le coût total chargé du poste intègre alors les commissions en plus du salaire de base.

> **NB** Pour simuler des commissions différentes entre plusieurs commerciaux, l'astuce consiste à créer un produit par commercial, afin que chacun ne touche pas de commission sur le chiffre d'affaires de ses collègues.

![Capture 9.4 : Modification d'un poste pour lui affecter une commission](/fichiers/c9_4.webp)

## Le détail des charges

Un second sous-onglet vous donne la synthèse, exercice par exercice : total du salaire brut, total des charges patronales, total de la masse salariale chargée, ETP moyen, et total des exonérations dont vous bénéficiez, notamment au titre du statut JEI.

![Capture 9.5 : Sous-onglet du détail des charges, la ligne des exonérations](/fichiers/c9_5.webp)

## Les types de poste {#position-type}

La rubrique Type de poste, accessible dans cette même thématique, relève des fonctionnalités Premium du logiciel.

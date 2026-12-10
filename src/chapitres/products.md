---
title: "Les produits"
menu: "Produits"
theme: operations
ordre: 30
resume: "Décrire ce que vous vendez, selon quatre types de facturation."
consultatif: false
---
La rubrique Produits, première de la thématique Opérations, est le point de départ de votre prévisionnel. Créer un produit, c'est décrire le modèle économique que vous voulez simuler : ce que vous vendez, à quel prix, avec quelle marge, et selon quelles conditions de règlement.

## Les quatre types de facturation

Quatre types de facturation vous sont proposés, chacun correspondant à une logique commerciale différente :

- **la facturation unitaire** : vous achetez un produit ou une matière première que vous revendez avec une marge. Le prix de vente est fixe pour une année donnée ;
- **la facturation récurrente** : elle couvre tout ce qui relève de l'abonnement ;
- **la facturation variable** : adaptée aux prestations de type bureau d'études, pour lesquelles chaque affaire a un montant propre. Le chiffre d'affaires se saisit alors directement dans la rubrique [Ventes](/sales/) ;
- **la facturation multiple** : une combinaison d'une facturation unitaire et d'une ou plusieurs facturations récurrentes.

La création suit une séquence guidée assez semblable d'un type à l'autre, ce qui rend la prise en main rapide une fois le premier produit créé.

![Capture 3.1 : Création d'un produit, les quatre types de facturation](/fichiers/c3_1.webp)

## La facturation unitaire

### Nom et taux de TVA

Commencez par donner un nom à votre produit. Les taux de TVA sont pré-remplis avec la valeur générale renseignée à la création du business plan.

Vous pouvez ici dissocier la TVA sur les ventes et la TVA sur les achats, et les ajuster si votre produit relève d'un taux réduit.

### Le prix de vente

Renseignez le prix de vente hors taxe pour chacune des années du business plan. Le prix peut évoluer d'une année sur l'autre, à la hausse comme à la baisse.

### La loi d'encaissement des produits

Cette étape définit les délais que vous accordez à vos clients pour vous régler. Elle s'exprime en pourcentage et se répartit du comptant jusqu'à cent vingt jours.

Vous pouvez ainsi simuler un acompte à la commande puis des paiements par tranches. Par exemple, 30 % au comptant, 30 % à soixante jours et 40 % à cent vingt jours après mise en service.

Ces conditions peuvent elles aussi évoluer d'une année à l'autre. Une entreprise qui vient de se créer accorde souvent des délais généreux pour séduire ses premiers clients malgré sa jeunesse, puis resserre ses conditions de paiement à mesure qu'elle s'installe et gagne en pouvoir de négociation.

![Capture 3.2 : Loi d'encaissement, répartition en pourcentages sur plusieurs échéances](/fichiers/c3_2.webp)

### Le coût d'achat des ventes

Le coût d'achat des ventes s'exprime en pourcentage et détermine votre marge brute. Il s'obtient en divisant votre prix d'achat par votre prix de vente, le rapport étant ensuite exprimé en pourcentage. Un produit vendu 1 000 euros avec 200 euros de matière première a donc un coût d'achat des ventes de 20 %.

Ne prenez en compte que le coût de matière et de sous-traitance directement lié à la production. Les frais généraux et les charges de personnel affectés à la production se renseignent dans les rubriques éponymes.

Ce coût peut évoluer d'année en année, généralement à la baisse sous l'effet des volumes.

> **NB** Erreur fréquemment commise : indiquer le coût d'achat des ventes en valeur plutôt qu'en pourcentage. Vérifiez cette saisie, car elle fausse l'intégralité de votre marge.

### La loi de décaissement des achats

Symétrique de la loi d'encaissement, elle décrit les conditions de paiement que vous négociez avec vos fournisseurs. Associée aux délais que vous accordez à vos clients, elle permet de calculer votre besoin en fonds de roulement.

Le mouvement y est inverse de celui des ventes. En création d'activité, il y a fort à parier que vos fournisseurs exigeront un paiement comptant, avant de vous accorder des délais plus intéressants à mesure que la relation de confiance s'installe.

## La facturation récurrente

Pour un produit de type abonnement, vous retrouvez le nom, les taux de TVA, puis un tarif de vente et, le cas échéant, un coût d'achat des ventes.

> **NB** Sur un abonnement à un service en mode SaaS, les coûts de serveur ne se renseignent pas ici mais dans les frais généraux. En revanche, pour un abonnement à une revue, le coût d'impression constitue bien un coût d'achat des ventes.

### Fréquence et première occurrence

Définissez la fréquence à laquelle l'abonnement se déclenche : mensuelle, trimestrielle, semestrielle ou annuelle.

La première occurrence détermine le délai entre l'engagement du client et la première facturation. Elle permet notamment de simuler une période de gratuité : en la fixant à trois mois, votre client ne commencera à payer qu'au quatrième mois.

### Durée de l'abonnement et attrition

Vous devez ensuite indiquer si l'abonnement est permanent ou non.

Sur un business plan court, ou si vos abonnements ne démarrent qu'en deuxième année d'un prévisionnel de trois ans, vous pouvez raisonnablement considérer que vos clients restent abonnés sur toute la période. Dans le cas contraire, deux méthodes permettent de gérer l'attrition :

- **le nombre d'occurrences** : si vous estimez qu'un client reste en moyenne dix-huit mois sur un abonnement mensuel, indiquez dix-huit occurrences ;
- **le taux de churn** : vous définissez un pourcentage de clients perdus, avec sa propre fréquence, mensuelle, trimestrielle, semestrielle ou annuelle.

> **NB** Le taux de churn s'applique dès le premier mois et se calcule par rapport au chiffre d'affaires du mois précédent. Son activation se pilote depuis la rubrique Ventes, que nous verrons au chapitre suivant.

![Capture 3.3 : Paramétrage de l'attrition, occurrences ou taux de churn](/fichiers/c3_3.webp)

## La facturation variable

Ce type de produit est le plus simple à créer, car vous ne renseignez aucun prix de vente. Le chiffre d'affaires de chaque affaire se saisit directement dans la rubrique Ventes.

Vous définissez uniquement la loi d'encaissement des produits et, facultativement, un coût d'achat des ventes assorti de sa loi de décaissement. Si vous laissez le coût d'achat des ventes à zéro, la loi de décaissement des achats est évidemment sans objet.

## La facturation multiple

Ce type de facturation permet de combiner une vente unitaire avec un ou plusieurs revenus récurrents. C'est le modèle du produit vendu avec son contrat de maintenance, ou de l'ensemble produit, abonnement de service et formation.

La logique de création se fait en deux temps.

Vous commencez par créer la partie unitaire, exactement comme pour un produit à facturation unitaire : prix de vente par année, loi d'encaissement, coût d'achat des ventes et loi de décaissement, chacun pouvant varier d'une année sur l'autre.

Une fois cette base créée, le symbole « € » apparaît sur la ligne du produit dans le tableau récapitulatif. En cliquant dessus, vous ajoutez des revenus complémentaires, qui utilisent le mécanisme de la facturation récurrente : tarif, fréquence, première occurrence et durée.

> **NB** Pour associer un revenu qui n'est pas réellement récurrent, comme une formation vendue une fois avec le produit, créez un revenu complémentaire dont le nombre d'occurrences est égal à un. La formation ne sera alors facturée qu'une seule fois, à chaque unité vendue.

Chaque vente du produit principal déclenchera ensuite automatiquement les revenus complémentaires associés.

![Capture 3.4 : Tableau récapitulatif des produits, avec le symbole € des revenus complémentaires](/fichiers/c3_4.webp)

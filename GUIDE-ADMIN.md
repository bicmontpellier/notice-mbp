# Mode d'emploi : administrer le site « Notice MBP »

- **Le site** : https://bicmontpellier.github.io/notice-mbp/
- **L'administration** : https://bicmontpellier.github.io/notice-mbp/admin/

Tout se fait dans le navigateur, sans rien installer. Chaque modification enregistrée apparaît sur le site environ 1 à 2 minutes plus tard (rechargez la page).

---

## 1. Se connecter à l'administration

1. Ouvrez https://bicmontpellier.github.io/notice-mbp/admin/
2. Cliquez sur **Sign In Using Access Token**. N'utilisez jamais « Sign In with GitHub » : ce bouton ne fonctionne pas.
3. Collez votre clé d'accès personnelle (voir la partie 5 pour la créer), puis validez.

Chaque personne utilise **sa propre clé**. Ne partagez jamais votre clé : c'est l'équivalent d'un mot de passe.

## 2. Ce que l'on peut modifier

| Menu de l'admin | Ce que cela change sur le site |
|---|---|
| **Chapitres** | Le texte et les captures de chaque rubrique. |
| **Réglages**, Accueil et version | Le texte d'accueil, le numéro de version, le PDF de la notice papier. |
| **Réglages**, Les questions qui reviennent | Les raccourcis de l'accueil. |

## 3. Les gestes courants

### Corriger un texte
**Chapitres**, ouvrez la rubrique, modifiez le **Texte**, puis **Save**. La page, la recherche et la version à imprimer se mettent à jour ensemble.

### Remplacer une capture
Dans le texte du chapitre, cliquez sur l'image, choisissez le nouveau fichier et gardez la légende dans le texte alternatif, sous la forme « Capture 3.1 : légende ».

### Ajouter un encadré
Dans le texte, créez une **citation** qui commence par **NB** ou **Important** en gras.

### Proposer le PDF de la notice papier
**Réglages**, **Accueil et version**, déposez le fichier dans **PDF de la notice papier**. Le bouton de l'accueil le propose aussitôt.

### Ce qu'il ne faut pas changer
Le nom du fichier d'un chapitre (`products`, `sales`…) : le logiciel s'appuie dessus pour ses liens d'aide. Changer un sous-titre change aussi son ancre ; pour la garder, ajoutez-la à la fin du sous-titre, par exemple `Les types de poste {#position-type}`.

### Supprimer un contenu
Ouvrez-le, menu **⋮** en haut à droite, puis **Delete**.

## 4. Mise en forme des textes

Les champs de texte long acceptent une mise en forme simple, avec les boutons de l'éditeur : gras, italique, listes à puces, liens. Pour un lien vers une page du site, écrivez l'adresse en commençant par `/`, par exemple `/treasury/`.

## 5. Créer sa clé d'accès (fine-grained)

Le site est dans l'organisation GitHub **bicmontpellier**. Chaque éditeur crée une clé limitée à ce seul dépôt :

1. Sur github.com, cliquez sur votre photo de profil en haut à droite, puis **Settings**. Tout en bas, ouvrez **Developer settings**.
2. **Personal access tokens**, puis **Fine-grained tokens**, puis **Generate new token**.
3. Nom : « Admin Notice MBP ». Expiration : 1 an (notez la date dans votre agenda).
4. **Resource owner** : choisissez **bicmontpellier** (et non votre compte personnel).
5. **Repository access** : *Only select repositories*, puis choisissez **notice-mbp**.
6. **Permissions**, puis **Repository permissions**, **Contents** : *Read and write*.
7. Cliquez sur **Generate token** et copiez la clé (elle commence par `github_pat_`). Elle ne sera plus jamais affichée : gardez-la dans votre gestionnaire de mots de passe.

Si l'organisation demande une validation des clés, la clé reste « pending » jusqu'à ce qu'un propriétaire de bicmontpellier l'approuve (**Settings** de l'organisation, puis **Personal access tokens**, puis **Pending requests**).

## 6. Ajouter ou retirer un éditeur

1. La personne crée un compte gratuit sur https://github.com si elle n'en a pas.
2. Un propriétaire de l'organisation l'ajoute comme **membre** de bicmontpellier : https://github.com/orgs/bicmontpellier/people, puis **Invite member**.
3. Il lui donne ensuite le droit d'écrire dans le dépôt : https://github.com/bicmontpellier/notice-mbp/settings/access, puis **Add people**, rôle **Write**.
4. La personne accepte l'invitation reçue par e-mail, crée sa clé (partie 5) et se connecte (partie 1).

Une personne extérieure à l'organisation (« outside collaborator ») ne peut pas créer de clé fine-grained pour bicmontpellier. Si vous ne voulez pas l'ajouter comme membre, elle peut utiliser une clé **classic** : **Tokens (classic)**, puis **Generate new token (classic)**, en cochant **uniquement** la case **public_repo**.

Pour retirer un éditeur : sur la page d'accès du dépôt, cliquez sur **Remove** à côté de son nom. Sa clé cesse aussitôt de fonctionner sur le site.

## 7. En cas de souci

- **« Bad credentials » ou connexion refusée** : la clé a expiré, a été mal copiée, ou attend encore l'approbation de l'organisation. Créez-en une nouvelle si besoin.
- **La modification n'apparaît pas** : attendez 2 minutes, puis rechargez la page (Ctrl+F5). L'état des publications est visible sur https://github.com/bicmontpellier/notice-mbp/actions. Une croix rouge signale un problème : prévenez Rom.
- **Une erreur à annuler** : chaque enregistrement est conservé dans l'historique du dépôt (https://github.com/bicmontpellier/notice-mbp/commits/main). Rom peut revenir à une version précédente.
- **Deux personnes modifient le même contenu en même temps** : le second enregistrement est refusé. Rechargez la page et refaites la modification.

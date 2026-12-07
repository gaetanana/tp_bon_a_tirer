# Bon à tirer · Le registre des épreuves

Une imprimerie fait relire un document au client avant de l’imprimer. Ce document est une **épreuve**. L’atelier veut retrouver un dossier, enregistrer l’accord du client et rouvrir sa fiche plus tard.

**Reprenez votre projet React et TypeScript actuel.** Gardez vos dossiers et vos bonus. Travaillez individuellement, sans IA. Vous pouvez consulter vos cours, vos TP et la documentation.

| Ce que vous voyez déjà dans votre application | Où reprendre |
| --- | --- |
| Seulement le titre ou un écran de départ | [E1 · Afficher les dossiers](#e1) |
| Des cartes, mais vous avez du mal à retrouver ou valider un dossier | [E2 · Filtrer et valider](#e2) |
| Les filtres et les boutons fonctionnent | [E3 · Ajouter et sauvegarder](#e3) |
| Vous savez ajouter un dossier et le retrouver après actualisation | [E4 · Ouvrir sa fiche](#e4) |
| Les quatre exercices fonctionnent, avec ou sans bonus | [Essai individuel](#parcours), puis [bonus au choix](#bonus) |

**Pour chaque exercice**, faites d’abord l’essai dans votre application. Si vous obtenez le résultat attendu, poursuivez. Sinon, choisissez comment compléter votre code. Les aides se déplient à la demande.

**Pour vous repérer dans la page**, ouvrez la [fiche CSS d’une page](schema-css.pdf). Les branches montrent où placer les balises du registre, de la carte et de la fiche.

Pour explorer un élément précis, ouvrez le [schéma CSS interactif](schema-css.html) dans un navigateur. Cliquez par exemple sur « À relire » dans la carte BAT 101. Vous verrez le fichier concerné et `<span className="badge review">`. Les deux classes sont sur le même élément.

La [fiche JSX par fichier](structure-html.md) donne les balises à adapter. Le [PDF des huit écrans](resultats-attendus.pdf) montre le projet à différents moments. Si vous avez déjà ajouté des fonctionnalités, gardez-les.

<details>
<summary>Je suis encore à l’écran Vite ou il me manque un fichier</summary>

Dans votre projet, placez [style.css](ressources/style.css) dans `src/`. Dans `src/main.tsx`, utilisez `import './style.css'` à la place de la feuille de départ de Vite. Placez [epreuves.ts](ressources/epreuves.ts) et [storage.ts](ressources/storage.ts) dans `src/data/`. Créez les dossiers `src/components/` et `src/pages/` s’ils manquent. Le routeur de *Cinéclub* servira à E4.

L’écran de départ comporte « Bon à tirer », « Atelier prépresse », « Registre des épreuves » et « Le registre est prêt. ». Les deux fichiers de démarrage sont disponibles dans le [premier sujet](sujet.md#depart). Si vous avez commencé, reprenez seulement les éléments manquants. [Écran de départ, p. 1](resultats-attendus.pdf#page=1)
</details>

<a id="e1"></a>

## E1 · Afficher les dossiers

Remplacez le message de départ par une carte par épreuve, sous « Registre des épreuves ». Sur chaque carte, on doit lire le numéro précédé de BAT, le titre, le client, le tirage en exemplaires et le statut.

**Faites l’essai.** Voici le contenu du fichier de départ, dans son ordre d’origine. Avec votre propre sauvegarde, tenez compte des dossiers ajoutés et des changements de statut. [Les quatre cartes, p. 2](resultats-attendus.pdf#page=2)

| Référence | Titre | Client | Tirage | Statut initial |
| --- | --- | --- | --- | --- |
| BAT 101 | Atlas des marées | Musée du large | 400 ex. | À relire |
| BAT 102 | Saison de chambre | Ensemble Orée | 600 ex. | Validée |
| BAT 103 | Herbiers de nuit | Jardin des Serres | 300 ex. | À relire |
| BAT 104 | Lignes de fuite | Galerie du Passage | 200 ex. | Validée |

Quand le tirage est inconnu, affichez « Tirage à confirmer ».

<details>
<summary>Aide · Comment passer du tableau à une carte par dossier ?</summary>

Le fichier `src/data/epreuves.ts` exporte le tableau `initialProofs` et le type `Proof` qui décrit **un** dossier. Dans `src/components/ProofCard.tsx`, exportez `ProofCard`. Ce composant reçoit un dossier en prop. Au départ, `App.tsx` parcourt le tableau avec `map` et utilise `proof.id` comme `key` pour que React reconnaisse chaque carte, même si elle change de place.

Dans les données, `review` signifie « À relire » et `approved` signifie « Validée ». La valeur `null` de `copies` signifie que le tirage est encore inconnu. [Balises de la carte](structure-html.md#e1)
</details>

<a id="e2"></a>

## E2 · Retrouver un dossier et enregistrer l’accord du client

L’atelier veut rechercher **une partie du titre** et choisir un statut dans le menu « Toutes », « À relire » ou « Validées ». Les deux critères s’appliquent ensemble. Majuscules, minuscules et espaces autour de la saisie doivent donner les mêmes résultats.

« Valider » change le statut de la carte choisie. « Rouvrir » la remet à relire. Le compteur indique **le nombre à relire sur le nombre total de dossiers** dans tout le registre.

**Faites l’essai avec BAT 101.** Partez de « Toutes » avec une recherche vide. Si la carte est déjà validée, rouvrez-la. Notez le compteur.

| Votre action | Ce que vous devez observer |
| --- | --- |
| Choisissez « À relire ». Tapez `atlas`, puis essayez `ATLAS` avec un espace avant et après. | BAT 101 est visible dans les deux cas. Le compteur garde sa valeur. [Exemple, p. 3](resultats-attendus.pdf#page=3) |
| Validez BAT 101. | La carte disparaît de cette vue. Le nombre à relire baisse de un, le total reste identique. Avec les statuts de départ, `2 / 4` devient `1 / 4`. |
| Passez à « Toutes » en gardant la recherche. | BAT 101 réapparaît avec « Validée » et le bouton « Rouvrir ». |
| Rouvrez BAT 101. Choisissez « À relire » et cherchez `zzz`. | Si aucun titre ne correspond, vous lisez « Aucune épreuve ne correspond. ». [Liste vide, p. 4](resultats-attendus.pdf#page=4) |
| Effacez la recherche et choisissez « Toutes ». | Vous retrouvez les dossiers et le compteur noté avant l’essai. |

<details>
<summary>Aide · Pourquoi la carte disparaît-elle alors que son dossier existe encore ?</summary>

`App` conserve le registre complet dans un état. `src/pages/RegisterPage.tsx` reçoit ce tableau et la fonction de changement de statut. Cette page affiche le titre du registre, le compteur, les filtres et la liste. L’en-tête « Bon à tirer » reste dans `App`.

Au clic, la carte transmet son numéro à la fonction reçue en prop. Pour BAT 101, le parent reçoit `101`. Avec `map`, il produit un nouveau tableau en copiant le dossier à modifier avec `...` et en conservant les autres. La page recalcule ensuite les cartes visibles avec `filter`. La carte validée ne répond plus au critère « À relire ». Calculez le compteur à partir du registre complet. [Balises des filtres et des actions](structure-html.md#e2)
</details>

<a id="e3"></a>

## E3 · Ajouter un dossier et le retrouver après actualisation

Placez le formulaire entre « Registre des épreuves » et le compteur. Vous pouvez envoyer le formulaire avec « Ajouter l’épreuve » ou avec Entrée.

- **Saisie incomplète.** Si « Titre » ou « Client » est vide ou contient seulement des espaces, gardez la saisie, affichez « Renseignez le titre et le client. » et conservez la liste.
- **Saisie acceptée.** Enlevez les espaces au début et à la fin des deux textes. Ajoutez le dossier en tête du registre, « À relire », avec « Tirage à confirmer ». Videz les champs et retirez le message d’erreur.
- **Numéro du dossier.** Prenez le plus grand numéro du registre complet et ajoutez un. Avec un registre vide, commencez à 101.
- **Sauvegarde.** À la réouverture, retrouvez les dossiers et leur dernier statut. Si le navigateur refuse l’écriture, affichez « Sauvegarde indisponible sur ce navigateur. » et laissez l’atelier continuer à travailler en mémoire.

**Si la sauvegarde vous bloque**, faites les deux premières manipulations ci-dessous. Essayez ensuite le lien vers la nouvelle fiche en E4 avant de recharger la page. Un dossier gardé uniquement en mémoire disparaît lors d’une actualisation ou d’une adresse saisie directement. Revenez aux deux actualisations une fois la sauvegarde en place.

**Avant l’essai**, videz « Rechercher un titre », choisissez « Toutes » et décochez « Trier par titre » si cette case existe. Ainsi, vous verrez la nouvelle carte en tête de liste.

1. Saisissez « Atelier Mica » dans « Client » et seulement des espaces dans « Titre ». Envoyez le formulaire. Le message apparaît, le client reste saisi et le nombre de dossiers reste identique. [Message, p. 5](resultats-attendus.pdf#page=5)
2. Remplacez les espaces par « Cahier des formes » et appuyez sur Entrée. Si vous avez déjà ce titre pour ce client, choisissez un titre encore libre. Notez le numéro de la nouvelle carte.
3. **Actualisez une première fois.** Retrouvez le dossier « À relire ». Avec les quatre dossiers de départ dans leur état initial, vous obtenez BAT 105 et `3 / 5`. [Après l’ajout, p. 6](resultats-attendus.pdf#page=6)
4. Validez cette carte, puis **actualisez une deuxième fois**. Le même numéro doit maintenant porter le statut « Validée ».

<details>
<summary>Aide · Le formulaire recharge la page ou les champs se vident trop tôt</summary>

Dans `src/components/ProofForm.tsx`, un champ contrôlé affiche la valeur d’un état React. À chaque saisie, `onChange` met cet état à jour. Utilisez `onSubmit` sur le formulaire pour que le bouton et Entrée déclenchent la même action. `event.preventDefault()` empêche le navigateur de recharger la page lors de l’envoi.

`trim()` enlève les espaces autour du texte. Vérifiez les deux textes nettoyés avant de les transmettre à `App`. Le parent connaît tous les numéros, même ceux que les filtres masquent. Videz les champs après l’ajout. [Balises du formulaire](structure-html.md#e3)
</details>

<details>
<summary>Aide · Que signifie (saved: boolean) => void dans le fichier fourni ?</summary>

Le service de sauvegarde est déjà écrit dans `src/data/storage.ts`. Dans `App.tsx`, importez `loadProofs` et `saveProofs` depuis `./data/storage`, puis `useState` et `useEffect` depuis `react`.

- `useState(loadProofs)` confie à React la fonction qui lit le registre pour choisir sa première valeur. Cela permet de retrouver vos dossiers avant la première sauvegarde.
- `const [canSave, setCanSave] = useState(true)` crée un indicateur et la fonction qui le met à jour. Au départ, on suppose l’écriture possible.
- Dans un effet qui dépend de `[proofs]`, `saveProofs(proofs, setCanSave)` transmet le registre et **une fonction**. L’effet sauvegarde au démarrage et après une modification du registre. Changer la recherche modifie seulement la vue.

Dans `storage.ts`, le deuxième argument s’appelle `onResult`. Lors de cet appel, `onResult` désigne donc `setCanSave`. Si l’écriture échoue, le service appelle `onResult(false)`. C’est comme appeler `setCanSave(false)` dans `App`. L’indicateur passe à `false` et permet d’afficher l’alerte. Une écriture réussie transmet `true`.

Dans `(saved: boolean) => void`, `saved` est le nom choisi pour la valeur reçue, `boolean` indique `true` ou `false` et `void` indique que le service n’attend aucune valeur de retour de cette fonction.

</details>

<a id="e4"></a>

## E4 · Ouvrir un dossier par son adresse

Sur chaque carte, « Voir la fiche » ouvre une page qui reprend la référence, le titre, le client, le tirage et le statut de ce dossier. Le registre doit conserver vos modifications pendant la navigation. Chaque fiche et chaque écran d’erreur proposent « Retour au registre ».

**Faites l’essai.** Si vous travaillez encore en mémoire, ouvrez d’abord la fiche du dossier ajouté en E3, puis utilisez « Retour au registre ». Pour les essais d’adresse, utilisez les dossiers de départ. Dans la barre d’adresse, gardez le début de l’adresse de votre application et changez seulement le chemin qui suit le port.

| Chemin | Résultat attendu |
| --- | --- |
| `/` | Le registre. Ouvrez BAT 101 depuis sa carte. |
| `/epreuves/101` | La fiche « Atlas des marées » s’ouvre et reste accessible après actualisation. [Fiche, p. 7](resultats-attendus.pdf#page=7) |
| `/epreuves/999` | « Épreuve introuvable ». Si le numéro 999 existe chez vous, essayez un autre numéro absent. [Numéro absent, p. 8](resultats-attendus.pdf#page=8) |
| `/archives` | « Page introuvable ». |

Si la sauvegarde fonctionne, revenez au registre et ouvrez le dossier ajouté en E3. Comparez son numéro, son titre et son statut à ceux de sa carte.

<details>
<summary>Aide · La fiche reste introuvable alors que le numéro existe</summary>

Comme dans *Cinéclub*, importez les éléments du routeur depuis `react-router` en version 7. Dans `main.tsx`, `BrowserRouter` entoure `App`. Dans `App.tsx`, gardez le registre au-dessus des pages. Utilisez `Routes` et `Route` pour associer `/` à `RegisterPage`, `/epreuves/:id` à `ProofPage` et `*` aux autres adresses. Un `Link` conduit à la fiche ou au registre.

Dans `src/pages/ProofPage.tsx`, `useParams()` lit `"101"` dans l’adresse. Le fichier de données contient le nombre `101`. Pour que `find` retrouve le dossier, comparez deux valeurs du même type. Si le chemin correspond à la route mais que ce numéro manque, c’est la fiche qui affiche « Épreuve introuvable ». [Balises de la fiche](structure-html.md#e4)
</details>

<a id="parcours"></a>

## Essai individuel · Suivre un dossier de bout en bout

Fermez les aides. Videz la recherche, choisissez « Toutes » et désactivez le tri si nécessaire. Ajoutez « Nuancier d’hiver » pour « Atelier Lin ». Si ce dossier existe déjà, choisissez un autre titre contenant « hiver ».

Retrouvez la carte avec `hiver`, validez-la, ouvrez sa fiche et actualisez. Vérifiez son numéro et son statut, puis revenez au registre. Dans votre code, retrouvez où le titre devient une propriété du dossier et où le numéro de l’adresse sert à retrouver ce dossier.

**Pour la correction**, gardez un résultat vérifié et le premier geste pour lequel vous avez eu besoin d’aide. Si vous bloquez, notez ce que vous attendiez et ce que vous voyez.

<details>
<summary>Deux questions de révision à faire dans vos notes</summary>

1. Dans `<Encart><strong>BAT 101</strong></Encart>`, quelle prop permet à `Encart` d’afficher le contenu placé entre ses balises ?
2. Deux routes enfants partagent un même menu. Le menu s’affiche seul. Quel composant de React Router faut-il placer dans le parent à l’endroit réservé à la sous-page ?
</details>

<a id="bonus"></a>

## Bonus au choix

**Choisissez un seul défi pour commencer.** Si vous avez terminé le premier sujet, vous pouvez passer directement à [B8 · Valider les cartes visibles](#b8) pour réviser les filtres ou à [B7 · Corriger un dossier](#b7) pour retravailler les formulaires. Les deux sont indépendants. Gardez vos bonus précédents.

| Bonus du premier sujet | Quand commencer | Comment le vérifier |
| --- | --- | --- |
| [B1 · Tirage confirmé](sujet.md#b1) | Dès E1 | Le total sous l’en-tête vaut 1 500 exemplaires avec les quatre dossiers de départ. Un tirage inconnu compte pour zéro. Filtrer conserve ce total. |
| [B2 · Trier par titre](sujet.md#b2) | Dès E2 | Cochez la case. Les titres de départ commencent par Atlas, Herbiers, Lignes, Saison. Décochez-la pour retrouver l’ordre précédent. Essayez aussi avec les deux filtres actifs. |
| [B3 · Refuser un doublon](sujet.md#b3) | Dès E3 | Un titre et un client déjà associés déclenchent « Cette épreuve existe déjà pour ce client. », même avec des majuscules ou des espaces autour des textes. La saisie reste visible. Un autre client peut utiliser ce titre. |
| [B4 · File de relecture](sujet.md#b4) | Dès E4 | Le lien « File de relecture » ouvre `/a-relire`. Chaque titre à relire mène à sa fiche. Revenez au registre, validez puis rouvrez un dossier et vérifiez la file après chaque action. Quand tout est validé, indiquez que la file est vide. |

### B5 · Rechercher sans les accents

Dès E2, faites en sorte que `marees` retrouve « Atlas des marées ». Le titre affiché et sauvegardé garde ses accents.

**Essayez dans « Toutes ».** Tapez `MAREES` avec des espaces autour, puis `marées`. BAT 101 doit apparaître dans les deux cas. Choisissez le statut opposé à celui de cette carte. Elle disparaît de la vue et le compteur conserve sa valeur.

<details>
<summary>Aide · Préparer le titre et la recherche pour les comparer</summary>

Voici une fonction utilisable dans `RegisterPage.tsx`. `text` est le texte que vous lui donnez. Appliquez-la au titre et à la recherche en conservant le traitement des majuscules et des espaces.

```ts
// On prépare une copie pour la comparaison. Le titre du dossier garde ses accents.
function withoutAccents(text: string) {
  // NFD sépare le « é » en une lettre et une marque d’accent.
  // \p{M} désigne les marques Unicode. Les options g et u permettent
  // de trouver toutes ces marques dans le texte et de gérer Unicode.
  return text.normalize('NFD').replace(/\p{M}/gu, '')
}
```

Par exemple, `withoutAccents('marées')` renvoie `'marees'`.
</details>

### B6 · Retrouver un titre avec les mots dans un autre ordre

Dès E2, acceptez plusieurs mots dans la recherche. **Tous les mots saisis doivent apparaître dans le même titre**, quel que soit leur ordre. Gardez la recherche partielle, les filtres et vos autres bonus.

**Essayez dans « Toutes ».** Tapez `nuit   herbiers` avec plusieurs espaces entre les mots. Vous devez retrouver BAT 103. Avec `nuit atlas`, aucun des quatre dossiers de départ ne convient. Si vous avez ajouté un titre contenant ces deux mots, sa carte doit apparaître. Videz le champ et vérifiez que tous les dossiers de la vue reviennent.

<details>
<summary>Aide · Comment vérifier que chaque mot est présent ?</summary>

`split(/\s+/)` découpe le texte à chaque groupe d’espaces. `every` renvoie `true` si chaque élément du tableau réussit le test. Essayez de prédire le résultat de cet exemple, puis changez seulement la recherche en `nuit atlas` en gardant le titre « Herbiers de nuit ».

```ts
// Les espaces répétés séparent les deux mots recherchés.
const words = 'nuit   herbiers'.split(/\s+/)

// Pour chaque mot, includes vérifie sa présence dans le même titre.
const matches = words.every((word) => 'herbiers de nuit'.includes(word))
```

Ici, `matches` vaut `true`. Dans votre registre, faites le test avec la saisie et le titre de chaque carte. Si vous avez aussi réalisé B5, essayez `marees atlas`.
</details>

<a id="b7"></a>

### B7 · Corriger un dossier depuis sa fiche

**Après E4.** L’atelier a mal saisi un titre ou un nom de client. Sur la fiche, « Modifier » ouvre un formulaire déjà rempli avec ces deux textes.

- **Annuler** ferme le formulaire et abandonne la saisie.
- **Enregistrer** applique les règles d’E3 sur les espaces et les champs obligatoires. En cas d’erreur, gardez la saisie et affichez le message d’E3. Si vous avez B3, vérifiez les doublons parmi les **autres** dossiers.
- Après une correction acceptée, le formulaire se ferme. La fiche et la carte affichent les nouveaux textes. Le dossier garde son numéro, son tirage, son statut et sa place dans le registre d’origine. Le tri par titre peut le déplacer à l’écran.

**Faites l’essai sur un dossier ajouté en E3.** Notez son numéro.

1. Modifiez le client, annulez, puis rouvrez le formulaire. Vous devez retrouver le client initial.
2. Essayez un titre composé d’espaces. Après le refus, corrigez le titre et le client, enregistrez puis actualisez la fiche. Retrouvez la même référence avec les deux textes corrigés. Vérifiez aussi la carte dans « Toutes », recherche vide.
3. **Si vous avez B3**, enregistrez le dossier avec ses propres textes. C’est autorisé. Essayez ensuite le titre et le client d’un autre dossier. Le message de doublon doit apparaître.

<details>
<summary>Aide · Comment permettre l’annulation ?</summary>

Dans `ProofPage.tsx`, partez des valeurs du dossier au clic sur « Modifier ». Les champs contrôlés gardent la saisie en cours. Comme en E3, utilisez un formulaire de classe `entry`, le bouton d’envoi `primary` et un paragraphe `error` si nécessaire. Donnez à « Annuler » le type `button` pour éviter l’envoi.

Une fois la saisie acceptée, transmettez le numéro et les deux textes à `App`. Reprenez la mise à jour d’E2 avec `map` pour copier uniquement le dossier de ce numéro. La sauvegarde d’E3 prend alors en compte la modification.
</details>

<a id="b8"></a>

### B8 · Valider les épreuves visibles

**Dès E2.** L’atelier veut approuver en un clic les dossiers qui correspondent à sa recherche et au statut choisi. Sous les filtres, affichez « Valider les épreuves visibles » quand au moins une carte affichée est à relire.

Au clic, validez **uniquement les cartes visibles à relire**. Les dossiers masqués gardent leur statut. Ceux qui étaient validés le restent. Conservez la recherche, le menu et le tri éventuel. Le compteur global et les cartes se mettent à jour. Le bouton disparaît quand il ne reste aucune carte visible à valider.

**Faites l’essai.** Avec les quatre dossiers de départ dans leur état initial, choisissez « Toutes » et tapez la lettre `i`. Les cartes 102, 103 et 104 sont visibles. Cliquez sur le bouton. Seule la 103 change de statut, le compteur passe de `2 / 4` à `1 / 4` et les trois cartes restent visibles. Effacez la recherche. BAT 101 doit toujours être à relire.

**Avec vos propres dossiers**, notez combien de cartes visibles sont à relire avant le clic. Le compteur doit baisser exactement de ce nombre.

**Pour vérifier le traitement de plusieurs cartes**, revenez dans « Toutes », recherche vide. Rouvrez les cartes 102 et 103 si elles sont validées. Tapez `i` et choisissez « À relire ». Si vous avez renommé ces dossiers, adaptez la recherche pour voir au moins deux cartes. Validez le groupe. Toutes les cartes affichées disparaissent de cette vue et le message de liste vide apparaît. Si vous avez E3, vérifiez les statuts après actualisation.

<details>
<summary>Aide · Comment garder les dossiers masqués et éviter de rouvrir les autres ?</summary>

Dans `RegisterPage.tsx`, partez de la liste que vous utilisez déjà pour afficher les cartes. Repérez les numéros visibles à relire et transmettez-les à `App` au clic. Placez le bouton de type `button` après le groupe `tools`.

Dans `App`, parcourez le registre complet avec `map`. Pour savoir si une carte fait partie du groupe, `ids.includes(proof.id)` vérifie si son numéro figure dans le tableau `ids`. Affectez le statut `'approved'` aux dossiers concernés. En E2, le bouton individuel inverse un statut dans les deux sens. Ici, le seul changement attendu va de « À relire » à « Validée ».
</details>

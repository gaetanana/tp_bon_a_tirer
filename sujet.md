# Bon à tirer · Le registre des épreuves

**Votre mission.** Construisez le registre d’une imprimerie. Une *épreuve* est le document que le client relit avant l’impression. L’atelier doit voir ce qui attend son accord, valider le bon dossier et retrouver son travail après avoir fermé la page. [Résultats attendus, 8 écrans](resultats-attendus.pdf)

Travaillez dans **un seul projet React + TypeScript**, de E1 à E4. À chaque étape, réalisez les gestes de « Vérifiez » sur votre écran. Si le résultat correspond, passez à la suite. Vos anciens cours, vos TP et la documentation sont autorisés. Écrivez le code vous-même, sans IA. Les indices s’ouvrent à la demande. Les bonus sont au choix, dès le palier indiqué.

[Départ](#depart) · [E1 Cartes](#e1) · [E2 Filtres et validation](#e2) · [E3 Ajout et sauvegarde](#e3) · [E4 Fiches et navigation](#e4)

<a id="depart"></a>

## Départ · Ouvrir le registre

1. Ouvrez un projet Vite React + TypeScript vierge avec le routeur utilisé dans *Cinéclub*. Le routeur servira en E4. Créez `src/components/`, `src/data/` et `src/pages/`.
2. Copiez [style.css](ressources/style.css) dans `src/`, [epreuves.ts](ressources/epreuves.ts) et [storage.ts](ressources/storage.ts) dans `src/data/`. Gardez les noms de fichiers, en particulier `epreuves.ts` sans accent.
3. Affichez « Bon à tirer », « Atelier prépresse », « Registre des épreuves » et « Le registre est prêt. ». Importez le CSS fourni dans `main.tsx`. Enlevez l’import de la feuille Vite d’origine. [Écran de départ, p. 1](resultats-attendus.pdf#page=1)

<details>
<summary>Base de départ prête à copier si l’écran Vite vous bloque</summary>

Les deux fichiers ci-dessous permettent de partir du même écran. Les exercices commencent ensuite.

#### `src/main.tsx` · B0 · fichier complet

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

#### `src/App.tsx` · B0 · fichier complet

```tsx
export default function App() {
  return (
    <main className="shell">
      <header className="masthead">
        <div>
          <h1>Bon à tirer</h1>
          <p>Atelier prépresse</p>
        </div>
      </header>
      <h2>Registre des épreuves</h2>
      <p className="empty">Le registre est prêt.</p>
    </main>
  )
}
```

</details>

<a id="e1"></a>

## E1 · Afficher les épreuves

Ouvrez `src/data/epreuves.ts`. Il fournit le type `Proof` et les quatre dossiers de `initialProofs`.

- Créez et exportez `ProofCard` dans `src/components/ProofCard.tsx`. Une carte reçoit **une** épreuve en prop. Affichez sa référence `BAT` suivie du numéro, son titre, son client, son tirage en exemplaires et son statut.
- Dans `App.tsx`, remplacez le message de départ par une liste de cartes. Gardez l’en-tête et le titre du registre. Utilisez le numéro du dossier comme clé. Traduisez `review` par « À relire » et `approved` par « Validée ». Un tirage `null` doit afficher « Tirage à confirmer ».

**Vérifiez.** Vous voyez quatre cartes dans l’ordre du fichier. La première indique « BAT 101 », « Atlas des marées », « Musée du large », « 400 ex. » et « À relire ». La deuxième est validée. [Les quatre épreuves, p. 2](resultats-attendus.pdf#page=2)

<details><summary>Indice · À quoi appartient le tableau ? Et le CSS ?</summary>

`App` parcourt la liste avec `map`. `ProofCard` utilise les propriétés de l’objet reçu. Pour retrouver la mise en page, utilisez `ul.cards` et `li.card`. Dans la carte, groupez référence (`p.reference`), titre (`h3`) et client (`p.client`) dans un `div`. Puis ajoutez `p.copies` et un `span` avec les classes `badge` et la valeur de `status`. Réutilisez l’idée de la carte de *Demandes de matériel*.

</details>

**Vous avez terminé E1 en avance ?** [Bonus 1 · Tirage confirmé](#b1).

<a id="e2"></a>

## E2 · Retrouver un dossier et le valider

- Dans `App`, gardez le registre complet dans un état. Déplacez le titre « Registre des épreuves » et sa liste dans `src/pages/RegisterPage.tsx`. L’en-tête « Bon à tirer » reste dans `App`. La page reçoit le registre et l’action de changement de statut. Dans chaque `ProofCard`, « Valider » fait passer cette seule épreuve à « Validée ». « Rouvrir » la remet « À relire ».
- Au-dessus de la liste, affichez le nombre à relire sur le nombre total. Ajoutez un champ « Rechercher un titre » et un menu « Statut » avec « Toutes », « À relire », « Validées ». Les deux critères se cumulent. Ignorez la casse et les espaces autour de la saisie. Si la liste affichée est vide, indiquez « Aucune épreuve ne correspond. ».

**Vérifiez dans cet ordre.** Choisissez « À relire », tapez `atlas` et vérifiez que le compteur global affiche encore `2 / 4`. Validez Atlas. La carte disparaît et le compteur passe à `1 / 4`. Revenez à « Toutes » pour rouvrir Atlas, puis effacez votre saisie. Vous devez retrouver les quatre dossiers et `2 / 4`. [Filtre combiné, p. 3](resultats-attendus.pdf#page=3) · [Aucun résultat avec `zzz`, p. 4](resultats-attendus.pdf#page=4)

<details><summary>Indice · Une action modifie les données, l’autre modifie seulement la vue</summary>

La carte peut transmettre son `id` au parent par une fonction reçue en prop. Le parent construit un nouveau tableau avec `map` et copie l’objet modifié avec `...`. La page conserve les valeurs des deux champs. Calculez la liste visible avec `filter` et le compteur sur la liste complète. Classes utiles : `count` pour le compteur, `tools` pour les champs, `actions` pour les boutons de carte et `empty` pour le message.

</details>

**Vous avez terminé E2 en avance ?** [Bonus 2 · Tri alphabétique](#b2).

<a id="e3"></a>

## E3 · Ajouter un dossier et le retrouver au rechargement

- Créez `src/components/ProofForm.tsx`. Dans `RegisterPage`, affichez le formulaire juste après le titre « Registre des épreuves » et avant le compteur. Il comporte deux champs contrôlés « Titre » et « Client », et un bouton « Ajouter l’épreuve ». Si l’un des champs est vide ou ne contient que des espaces, affichez « Renseignez le titre et le client. » et gardez la saisie.
- À la validation, enlevez les espaces autour des deux textes. Ajoutez le dossier **en tête**, à relire, avec un tirage à confirmer. Son numéro est le plus grand numéro existant + 1. Partez de 101 si le registre est vide. Videz les deux champs après l’ajout. Valider avec la touche Entrée doit aussi fonctionner.
- Dans `App`, reliez l’état complet au stockage du navigateur. Les deux fonctions de `src/data/storage.ts` sont fournies. Au démarrage, récupérez les dossiers enregistrés ; après une modification du registre, sauvegardez la nouvelle liste. En cas d’écriture refusée, gardez le registre utilisable et signalez que la sauvegarde est indisponible.

**Vérifiez.** Remettez le menu sur « Toutes » et videz la recherche. Envoyez d’abord un formulaire incomplet. Ensuite, ajoutez « Cahier des formes » pour « Atelier Mica ». Avec le jeu de départ, sa référence est **BAT 105**. Rechargez la page : elle doit encore être en tête avec « Tirage à confirmer ». Validez-la, rechargez une seconde fois et vérifiez son statut. [Saisie incomplète, p. 5](resultats-attendus.pdf#page=5) · [Dossier ajouté après actualisation, p. 6](resultats-attendus.pdf#page=6)

<details><summary>Indice · Trois endroits à distinguer : formulaire, registre et sauvegarde</summary>

`onSubmit` reçoit l’événement. `preventDefault()` garde la page ouverte. Le formulaire transmet le titre et le client. `App`, qui connaît tous les numéros, crée l’objet. Pour l’affichage, utilisez `form.entry`, des `label`, `button.primary` et `p.error` pour l’erreur. Pour la sauvegarde, reprenez le principe de l’exercice 8 de *Demandes de matériel* : donnez la fonction de lecture à `useState` pour initialiser la liste et utilisez `useEffect` avec la liste complète comme dépendance. `loadProofs()` renvoie le registre à l’ouverture. `saveProofs(proofs, setCanSave)` enregistre le tableau puis indique à votre composant si l’écriture a réussi. Créez l’état booléen `canSave` avec la valeur initiale `true`. Passez sa fonction `setCanSave` au service comme deuxième argument. Celui-ci lui transmet `true` en cas de réussite ou `false` en cas de refus. Importez `loadProofs` et `saveProofs` depuis `./data/storage` dans `App.tsx`. Si `canSave` vaut `false`, affichez « Sauvegarde indisponible sur ce navigateur. ».

</details>

**Pour avancer si la sauvegarde vous bloque.** Gardez le formulaire et les modifications en mémoire avec `useState`, passez à E4, puis revenez au test de rechargement.

**Vous avez terminé E3 en avance ?** [Bonus 3 · Doublon de commande](#b3).

<a id="e4"></a>

## E4 · Ouvrir une fiche par son adresse

1. Reprenez le routeur de *Cinéclub*. Dans `main.tsx`, placez le routeur autour d’`App`. Dans `App.tsx`, associez `/` au registre et `/epreuves/:id` à la fiche. Le registre complet reste dans `App` pendant la navigation.
2. Ajoutez « Voir la fiche » sur chaque carte. La fiche (`src/pages/ProofPage.tsx`) retrouve l’objet grâce au numéro présent dans l’adresse. Affichez référence, titre, client, tirage et statut. Un lien « Retour au registre » ramène à la liste.
3. `/epreuves/999` doit afficher « Épreuve introuvable ». Une adresse inconnue comme `/archives` doit afficher « Page introuvable ». Dans les deux cas, proposez un retour au registre.

**Vérifiez.** Ouvrez Atlas depuis sa carte, puis actualisez directement `/epreuves/101`. La même fiche doit se rouvrir. Essayez ensuite `/epreuves/999` et `/archives`. Enfin, ouvrez la fiche de votre nouvelle épreuve et vérifiez que son titre et son statut correspondent au registre. [Fiche Atlas, p. 7](resultats-attendus.pdf#page=7) · [Numéro inconnu, p. 8](resultats-attendus.pdf#page=8)

<details><summary>Indice · Le numéro existe dans les données, mais la fiche semble absente</summary>

`useParams()` lit du texte. Dans les données, `id` est un nombre. Les imports de routage de *Cinéclub* viennent de `react-router` avec la version 7. Comparez les valeurs dans le même type avec `find`. Utilisez `Link` pour naviguer, `*` pour l’adresse inconnue. Placez les gestes de la carte dans `.actions`, la fiche dans `.detail` avec une liste descriptive (`dl`, `dt`, `dd`) et donnez au lien retour la classe `back`.

</details>

**Vous avez terminé E4 en avance ?** [Bonus 4 · File de relecture](#b4).

## Dernier essai individuel

Sans ouvrir d’indice, ajoutez « Nuancier d’hiver » pour « Atelier Lin ». Retrouvez-le en tapant `hiver`, validez-le, ouvrez sa fiche, actualisez et revenez au registre. Vérifiez que le dossier et son statut sont conservés. Notez le premier geste pour lequel vous avez eu besoin d’un exemple ; c’est celui à reprendre avant l’évaluation blanche.

<details><summary>Deux rappels supplémentaires si vous avez fini le parcours</summary>

Répondez dans vos notes. Ces deux extraits se lisent séparément de votre application.

1. Dans `<Encart><strong>BAT 101</strong></Encart>`, quelle prop permet au composant `Encart` d’afficher le contenu placé entre ses balises ?
2. Dans une route parent avec deux routes enfants, vous voyez le menu commun mais aucune des deux sous-pages. Quel composant de React Router le parent doit-il rendre à l’endroit réservé à la sous-page ?

</details>

## Bonus indépendants

Choisissez un bonus dès que vous avez atteint son palier. Chaque bonus reste dans votre projet et le parcours commun fonctionne aussi si vous en sautez un.

<a id="b1"></a>

**1 · Tirage confirmé · Dès E1.** Sous l’en-tête, affichez le total des exemplaires dont le tirage est connu. Les quatre dossiers de départ donnent **1 500 exemplaires**. Un tirage à confirmer compte pour zéro. Plus tard, filtrer le registre gardera ce total inchangé. Pour conserver le bonus au passage à E2, gardez son affichage dans `App`, alimenté par l’état du registre complet.

<a id="b2"></a>

**2 · Tri alphabétique · Dès E2.** Ajoutez une case « Trier par titre ». Cochée, elle classe les dossiers visibles de A à Z. Décochée, elle restitue leur ordre d’origine. Avec « Toutes », les quatre titres commencent par Atlas, Herbiers, Lignes, Saison. Le tri doit aussi fonctionner avec le filtre de statut et la recherche.

<a id="b3"></a>

**3 · Doublon de commande · Dès E3.** Refusez un couple titre/client déjà présent, même si la casse change ou si des espaces entourent les textes. Affichez « Cette épreuve existe déjà pour ce client. ». Gardez le formulaire rempli pour permettre la correction. Le même titre pour un autre client reste accepté.

<a id="b4"></a>

**4 · File de relecture · Dès E4.** Ajoutez un lien « File de relecture » vers `/a-relire`. Sur cette page, affichez les seuls dossiers encore à relire et un lien vers la fiche de chacun. Quand tout est validé, indiquez que la file est vide. Donnez un lien de retour au registre. Valider puis rouvrir un dossier dans le registre doit mettre la file à jour.

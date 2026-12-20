\# Journal des décisions — Mc's Gold Mine

&#x20;

Ce journal garde la trace des choix validés \*\*et des options refusées\*\*, pour ne pas les reproposer.

Ajouter une ligne à chaque changement de cap, la plus récente en bas.

&#x20;

Format : \*\*décision\*\* — raison / précision. ❌ = option refusée.

&#x20;

\---

&#x20;

\## 24 octobre 2026 — Prototype

&#x20;

\### Concept

\- \*\*Métaphore du musée privé\*\* : intro en galerie, sections en étages, collections en salles, objets en vitrines.

\- \*\*Intro passable d'un tap\*\*, courte (≈ 3,5 s).

\### Galerie de l'intro

\- ❌ Ambiance musée classique (parquet, murs vert sombre, moulures) — jugée pas assez moderne.

\- \*\*Ambiance moderne\*\* : sol en marbre blanc veiné, murs grège, plinthe en creux, rubans lumineux.

\- \*\*Plaque au-dessus de la porte : « Mc's Gold Mine »\*\*.

\- Brume de profondeur de la couleur des murs — une brume sombre créait un rectangle noir au bout de l'allée (bug corrigé).

\### Ascenseur

\- \*\*Animation allongée\*\* à ≈ 2,3 s pour un étage (première version ≈ 1 s, jugée trop rapide).

\### Interface

\- ❌ Interface vert sombre, puis anthracite.

\- \*\*Bleu nuit + or\*\*, assorti aux boutons d'ascenseur dorés.

\- ❌ Polices à empattement (Cinzel, Spectral) dans l'interface — conservées seulement pour l'intro, la plaque et les pièces.

\- \*\*Polices modernes\*\* : Sora (titres) + Manrope (texte).

\### Liste des objets d'une salle

\- \*\*Mise en page inspirée d'une boutique vintage\*\* (vignette à gauche, texte à droite, date manuscrite, prix, icône en haut à droite, séparateurs fins).

\- \*\*Nom de l'objet d'abord, marque à la ligne\*\*, partout dans l'app.

\- ❌ Vignette avec chapeau doré et rampe lumineuse, et allumage en scintillement.

\- \*\*Vignette simplifiée\*\* : l'objet derrière une simple vitre de protection.

\### Fiche objet

\- \*\*Panneau qui monte sur fond flouté\*\*, inspiré d'une fiche de jeu vidéo (boutons ⋯ et × en haut, visuel centré, titre, méta, description, « Lire la suite »).

\- ❌ Faisceau / cône de lumière au-dessus de la vitrine.

\- ❌ Arêtes dorées sur le cube de verre.

\- ❌ Chapeau en bois au-dessus du verre.

\- \*\*Vitrine de la fiche\*\* : socle blanc mat + plateau en bois brun sous le verre + cube de verre simple.

\### Vitrines de l'intro

\- ❌ Chapeau et panneau lumineux au-dessus du verre (retirés aussi dans l'intro).

\- ❌ Arêtes dorées sur le verre.

\- ❌ Objets en lévitation dans la vitrine.

\- ❌ Objets ou plateaux qui tournent.

\- \*\*Visuels plats et fixes, tournés vers l'allée\*\*, posés au fond de la vitrine — pensés pour afficher mes photos.

\- Photo détourée → objet debout ; photo avec fond → tirage à marge claire, légèrement incliné.

\## 25 octobre 2026

&#x20;

\### Accueil

\- ❌ Cartels crème façon étiquette de musée.

\- \*\*Accueil façon app mobile\*\* : salutation + date, tuiles de chiffres, cartes « Dernières acquisitions » avec \*\*miniature dans l'angle supérieur gauche\*\*. Boutons d'ascenseur conservés en pied de page.

\### Pièce « MC »

\- ❌ Reproduire la pièce de Picsou (création Disney) — remplacée par une pièce originale au monogramme « MC ».

\- ❌ Pièce peinte dans le tableau au fond de l'allée — rendu flou et peu lisible.

\- \*\*Pièce en relief sur la porte d'entrée, coupée en deux\*\* : chaque moitié part avec son battant à l'ouverture.

\- \*\*La pièce signale les favoris\*\* : grise = non favori, dorée = favori, tour sur elle-même à l'ajout.

\- ❌ Icône signet pour les favoris.

\### Technique

\- \*\*PWA\*\* (application web installable) plutôt qu'app native : réutilise le prototype, chemin le plus court pour un projet personnel. Passage au natif possible plus tard.

\- \*\*Données locales\*\* : IndexedDB, aucune donnée en ligne. Sauvegarde par export/import d'un fichier .zip.

\- \*\*Détourage\*\* : modèle dans le navigateur + secours par PNG détouré avec iOS.

&#x20; - ❌ Service de détourage en ligne (photos envoyées à un tiers, payant).

\- \*\*Maquette = référence de rendu, pas code de production\*\* : reproduire fidèlement le rendu, réorganiser le code en composants.

&#x20;

\### Icône de l'application (étape 0)

&#x20;

\- ❌ Pièce « MC » en traits fins (encre marron), les deux lettres se touchaient — illisible, surtout en petite taille sur l'écran d'accueil.

\- ❌ Monogramme « M » seul, plat, sans relief.

\- ❌ Porte voûtée abstraite (clin d'œil à la porte de l'intro, pièce fendue en haut).

\- ❌ Gemme facettée façon low-poly.

\- ❌ Monogramme « M » dessiné en traits (police système) avec contour très sombre — relief jugé trop appuyé.

\- \*\*Pièce dorée en relief, monogramme « M » en New Rocker\*\* : dégradé bombé, tranche visible, ombre portée, relief embouti discret. New Rocker réservée à cette icône statique uniquement (jamais dans l'interface). Générée par script (`resvg` + police locale en `.ttf`), aucune dépendance réseau à l'exécution.

&#x20;

\### Ascenseur : « Ajouter un objet » retiré des étages (étape 1)

&#x20;

\- ❌ Étage 2 dédié « Ajouter un objet » (version initiale de specs.md § 3) : obligeait à reprendre l'ascenseur depuis n'importe quelle salle pour ajouter un objet.

\- \*\*Bouton flottant « + »\*\*, visible sur tous les étages, ouvre le formulaire d'ajout en panneau coulissant (comme la fiche objet) plutôt qu'un étage dédié. L'ascenseur passe à \*\*trois étages\*\* : R · Accueil, 1 · Mes collections, 2 · Statistiques.

&#x20;

\### Champs personnalisés par salle (étape 2)

&#x20;

\- ❌ Colonnes fixes par type d'objet (club, taille, auteur, éditeur…) : la plupart resteraient vides selon la catégorie, et chaque nouveau type de collection demanderait de modifier le schéma.

\- ❌ Attribut/valeur normalisé dans une table séparée (EAV) : plus « requêtable » mais complexité inutile pour une appli mono-utilisateur.

\- \*\*Champ souple `details` sur chaque objet\*\* (clé/valeur libre), avec un \*\*gabarit de noms de champs porté par la salle\*\* (`champsPersonnalises`) pour que le formulaire d'ajout propose des champs cohérents par catégorie (ex. Club/Saison/Taille pour une salle « Maillots »). Changer le gabarit d'une salle n'affecte pas rétroactivement les objets déjà créés.

&#x20;

\### Dates et prix de l'objet (étape 2)

&#x20;

\- ❌ `dateAffichee` + `mois`/`annee` + `acquisLe` séparés : trois représentations de la même date d'achat, source de confusion.

\- \*\*`achatMois` (optionnel) + `achatAnnee`\*\* : une seule date d'achat structurée, utilisée pour les filtres et les statistiques. `dateAffichee` reste à part, en texte libre, pour l'affichage (« Circa 1956 »).

\- \*\*`prix` renommé en `prixAchat`\*\*, et ajout de \*\*`prixRevente`\*\* (prix max estimé à la revente) : les deux coexistent désormais dans les données (répond à la question ouverte § 9.7). Reste à décider lequel afficher par défaut sur chaque écran.

&#x20;

\### Pièce favori : réutilisation de l'icône de l'app (étape 3)

&#x20;

\- ❌ Pièce dessinée en SVG avec monogramme « MC » en Cinzel (version initiale) : deux dessins de pièce différents dans l'app (icône vs favori), pas cohérent.

\- \*\*La pièce favori réutilise `favicon-32.png`\*\* (même médaillon doré en relief, monogramme « M », voir § 2 Icône de l'application) : une seule pièce pour toute la marque. État non favori obtenu par filtre CSS (`grayscale` + assombrissement), pas par un second visuel. Le monogramme « MC » reste utilisé pour la pièce de la porte dans l'intro 3D (§ 4.1), rendue séparément en Three.js.

&#x20;

\### Détourage par IA dans le navigateur : reporté en v2 (étape 6)

&#x20;

\- \*\*Évaluation faite\*\* (pour reprise en v2, ne pas la refaire) :

&#x20; - \*\*@imgly/background-removal\*\* : licence AGPL (gratuite, acceptable en usage personnel non redistribué). API minimale : `removeBackground(blob) → Promise<Blob>`. Modèles : `isnet_quint8` (~40 Mo, quelques artefacts) ou `isnet`/`isnet_fp16` (~80 Mo, meilleure qualité). Fonctionne en React/Vite (la mention « NextJS 15 only » de la doc ne concerne qu'un guide d'intégration, pas une limite réelle — projets React tiers confirmés). Perf optimale nécessite des en-têtes serveur `Cross-Origin-Opener-Policy`/`Cross-Origin-Embedder-Policy` (SharedArrayBuffer) ; sans eux, fonctionne quand même en mono-thread (juste plus lent). C'était la piste retenue.

&#x20; - ❌ \*\*RMBG-1.4 via Transformers.js\*\* : licence non-commerciale (OK pour un usage perso, mais plus restrictive), intégration plus générale/moins directe.

\- \*\*❌ Reporté\*\* : `npm audit` a signalé une vulnérabilité haute sévérité dans `zod` (dépendance interne d'`@imgly/background-removal`, exhaustion mémoire sur des collections surdimensionnées). Risque jugé faible dans ce contexte (pas de données tierces non fiables, usage local), mais pas de correctif propre disponible sans rétrograder la librairie — décision de ne pas introduire cette dépendance maintenant.

\- \*\*Solution de secours\*\* (déjà en place depuis l'étape 5) : import d'un PNG déjà détouré via iOS (Photos → copier le sujet), détecté automatiquement à l'import.

&#x20;

\### Pièce de la porte (intro 3D) : réutilisation de l'icône de l'app (étape 8)

&#x20;

\- ❌ Dessin procédural d'origine de la maquette (monogramme « MC », grènetis, couronne de laurier, millésime « MMXXVI », étoile, texture + bump map générées séparément) : complexe à maintenir, et une pièce différente de celle utilisée partout ailleurs dans l'app.

\- \*\*Réutilisation du dessin de l'icône de l'app\*\* (médaillon doré, monogramme « M ») pour la pièce de la porte : une seule pièce cohérente dans toute l'app (icône, favori, intro). Texture dédiée régénérée à plus haute résolution (1024 px) à partir du même script `scripts/generate-icons.mjs`. Le split en deux moitiés à l'ouverture de la porte reste inchangé (c'est géométrique, indépendant du dessin).

&#x20;

\### Éclairage et timing de l'intro 3D, ajustés avec l'utilisateur (étape 8)

&#x20;

\- \*\*Intensités des lumières relevées très au-dessus des valeurs de la maquette\*\* (ex. lampe du vestibule : 0,9 → 95) : Three.js récent calcule l'éclairage de façon physique (candela), contrairement à la version r128 utilisée par la maquette — les anciennes valeurs rendaient la scène quasi noire. Ajusté par itérations successives avec retour visuel de l'utilisateur (je ne peux pas tester le rendu WebGL moi-même).

\- \*\*Pause de 0,35 s ajoutée avant l'ouverture de la porte\*\* (vestibule fermé visible plus longtemps) : préférence utilisateur.

\- \*\*Trajet de la caméra ralenti en deux temps\*\* (2,9 s → 4,4 s → 7 s) une fois les 8 vitrines ajoutées (phase B) : à vitesse d'origine, pas assez de temps pour distinguer une vitrine au passage. Cadence de l'oscillation de marche compensée pour rester naturelle malgré le trajet plus long. Durée totale de l'intro passée à ≈ 7,5 s (specs.md § 4.1 mis à jour).

\- \*\*Lumières de vitrine renforcées\*\* (intensité 18 → 55) : quatre `PointLight` déjà positionnées exactement aux coordonnées des paires de vitrines — renforcées plutôt que d'en ajouter de nouvelles (coût de performance moindre). Pas de géométrie de source visible : cohérent avec le refus du faisceau/de la rampe lumineuse au-dessus des vitrines (maquette).

\- ❌ Sous-titre « Collections particulières » sous le titre de l'intro (présent dans la maquette) : jugé inutile, retiré.

\- \*\*Fondu de sortie déclenché bien avant la fin mathématique du trajet\*\* (0,3 s → 2,2 s d'avance) : avec l'easing ease-in-out, la caméra ralentit fortement en approchant la fin du trajet, donnant une impression d'immobilisation prolongée face au fond du couloir. Le fondu masque maintenant cette portion quasi statique plutôt que d'attendre l'arrêt complet.

&#x20;

\### Champs personnalisés typés : type « progression » (avant étape 9)

&#x20;

\- ❌ Parser du texte libre (ex. « 1-6, 9 / 25 ») pour en tirer un pourcentage : fragile, aucun format fiable à interpréter.

\- \*\*Chaque champ personnalisé a désormais un type\*\* (`texte` ou `progression`), pas seulement un nom. Un champ `progression` stocke deux nombres (`actuel`, `total`) au lieu d'un texte, et s'affiche comme une vraie barre de progression (ex. « Volumes possédés » d'une collection de mangas : 6/25). Décidé avant de construire le formulaire d'ajout (étape 9) pour ne pas avoir à le refaire.

&#x20;

\### Formulaire d'ajout/modification (étape 9)

&#x20;

\- \*\*Numéro de salle suggéré automatiquement\*\* : à la création d'une salle depuis le formulaire, le chiffre romain proposé est celui qui suit le plus grand numéro de salle existant (+1), toujours modifiable.

\- \*\*Question § 9.7 tranchée : `prixAchat` affiché partout\*\*, plus de mention « valeur estimée » nulle part (listes, accueil, fiche, total par salle). `prixRevente` reste capturé dans le formulaire mais n'est affiché nulle part pour l'instant — pourra resservir plus tard (stats, revente).

\- \*\*Menu « ⋯ »\*\* : « Modifier » et « Supprimer » (avec confirmation) sont implémentés. « Déplacer vers une autre salle » et « Partager » restent différés (message temporaire) — toujours \[à concevoir].

\- ❌ Création de salle en champs intercalés dans le formulaire (version initiale) : jugé moins propre. \*\*Remplacé par une popup dédiée\*\* (nom + numéro, Annuler/Créer) qui revient sur le formulaire une fois la salle créée, déjà sélectionnée.

\- \*\*Bug corrigé : artefact visuel à la fermeture des panneaux\*\* (fiche objet, formulaire) : un `.cancel()` appelé juste après la fin de l'animation de fondu faisait brièvement réapparaître l'état « avant fermeture » avant le passage en `hidden`. Retiré : l'animation reste figée sur l'état disparu (`fill: forwards`) jusqu'à la prochaine ouverture, qui l'annule à ce moment-là seulement.

&#x20;

\### Gestion des salles : renommer et supprimer

&#x20;

\- \*\*Suppression bloquée si la salle n'est pas vide\*\* : message invitant à vider la salle d'abord (nombre d'objets affiché), plutôt que de supprimer automatiquement les objets qu'elle contient ou de les déplacer. Évite toute perte de données accidentelle.

\- \*\*Point d'entrée\*\* : lien « Gérer les salles » en haut de « Mes collections », panneau listant chaque salle avec Renommer (numéro + nom) et Supprimer.

\- \*\*Renumérotation automatique après suppression\*\* : les salles restantes sont renumérotées I, II, III… sans trou (plus seulement les suivantes, toute la liste est recalculée selon son ordre). Le champ technique `ordre` est recompacté au même moment pour éviter toute collision avec une salle créée ensuite.

&#x20;

\### Statistiques (étape 11)

&#x20;

\- \*\*Champ `anneeCreation` (optionnel)\*\* ajouté à `Objet` : année de fabrication/création, distincte de `achatAnnee` (année d'acquisition). Pas garanti pour chaque objet — la stat « objet le plus ancien » utilise `anneeCreation ?? achatAnnee` par objet.

\- \*\*Filtres/tri\*\* placés dans « Mes collections » (liste d'objets d'une salle), pas dans Statistiques : c'est là qu'on parcourt les objets, donc l'endroit naturel pour les trier. Statistiques reste consacré aux vues d'ensemble (KPIs, barres, graphiques).

\- \*\*Courbe d'évolution\*\* : comme l'app ne garde pas d'historique de valorisation, c'est une courbe de dépense cumulée (somme des prix d'achat dans le temps), pas une estimation de valeur de marché — présentée comme telle pour éviter toute confusion.

\- \*\*Graphiques en SVG/CSS fait main\*\* (camembert via `conic-gradient`, histogrammes/courbes en SVG), pas de librairie de graphiques tierce : cohérent avec la stack minimale du projet.

\- \*\*Palette élargie pour les graphiques uniquement\*\* : la règle « bleu nuit + or, aucune couleur en dur » (§ 2) rendait un camembert à plusieurs salles illisible (nuances d'un seul doré trop proches). Ajout de 5 variables `--chart-1` à `--chart-5` (dérivées du thème, voir specs.md § 2), réservées aux graphiques. La légende textuelle (nom de salle + %) reste la source d'information principale, la couleur n'étant qu'un repère secondaire.

&#x20;

\- \*\*« Date affichée » auto-générée\*\* : au lieu d'être toujours saisie à la main, elle se déduit automatiquement de l'année de création (ou de l'année d'achat à défaut) sous la forme « Circa AAAA », tant que l'utilisateur ne l'a pas modifiée lui-même (un champ texte modifié manuellement n'est plus jamais réécrit automatiquement).

&#x20;

\- \*\*Gabarit de champs personnalisés par salle, enfin accessible\*\* : la mécanique « progression » (prévue dès l'étape 9 pour des séries comme les mangas) existait dans les données mais aucune interface ne permettait de créer un champ sur une salle — `champsPersonnalises` était toujours vide à la création. Ajout d'une action « Champs » dans « Gérer les salles » (ajout/suppression, nom + type Texte/Progression).

&#x20;

\- \*\*Multiplicateur de valeur par volumes possédés\*\* : si la salle d'un objet définit un champ « progression », son prix d'achat et sa revente potentielle (partout où ils sont affichés ou totalisés — fiche, accueil, collections, statistiques) sont multipliés par le nombre de volumes \*\*possédés\*\*, pas par le total de la série — reflète la valeur réelle de ce qu'on possède, pas un objectif. Permet de n'entrer que le nom de la série et le prix unitaire.

&#x20;

\- \*\*Champ « progression » revu en « du tome / au tome / série complète »\*\* (remplace l'ancien couple actuel/total) : `{ du, au, complet }`. Le nombre possédé se déduit (`au − du + 1`) plutôt que d'être ressaisi, et couvre le cas d'une collection commencée en cours de série (ex. tomes 5 à 20, les 4 premiers manquants). L'interrupteur « Série complète » déclenche un ruban doré sur la vignette de l'objet (angle supérieur gauche) dans les listes (accueil, collections).

&#x20;

\- \*\*Champ `achatAnneeFin` (optionnel)\*\* : pour une série achetée sur plusieurs années (ex. mangas complétés entre 2020 et 2024), la valeur d'achat est répartie à parts égales entre `achatAnnee` et `achatAnneeFin` dans les statistiques par année (histogramme, courbe d'évolution) — évite qu'une série entière ne pèse artificiellement sur une seule année. Approximation volontaire (répartition régulière, pas les vraies dates de chaque tome) : suffisant pour une vue d'ensemble, sans devoir saisir chaque volume séparément.

&#x20;

\### Nombre d'exemplaires (quantité)

&#x20;

\- \*\*Champ `quantite` (défaut 1)\*\*, distinct du système « progression » (tomes d'une série) : représente des exemplaires \*\*identiques\*\* du même objet (ex. 2 paires de lunettes identiques). Les deux multiplicateurs se cumulent pour la valeur, mais seule la quantité compte dans les indicateurs de nombre d'objets — la progression ne change que la valeur, jamais le nombre d'objets.

\- \*\*Prix unitaire affiché partout sauf les totaux\*\* : la fiche, l'accueil et la liste d'une salle affichent le prix \*\*unitaire\*\* (prix × progression de série le cas échéant, mais pas × quantité). Seuls les totaux (sous-titre de salle, Statistiques) multiplient par la quantité. Décidé après un premier essai qui multipliait partout — jugé trompeur de voir un prix \"gonflé\" sur un seul exemplaire affiché.

&#x20;

\### Documents (factures), étape 13

&#x20;

\- \*\*Nouvelle table `piecesJointes`\*\* (migration Dexie v3, indexée par `objetId`) : plusieurs documents par objet, photo ou PDF uniquement, 15 Mo max chacun. Pas de vignette générée pour les PDF (coûterait une librairie dédiée) ni pour les photos (le fichier original sert directement).

\- \*\*Visualiseur intégré réservé aux photos\*\* : testé sur iPhone, le rendu PDF en `<iframe>` (même avec le paramètre `#view=Fit`) s'affichait toujours zoomé, de façon non corrigible côté CSS — limite du moteur PDF de Safari en contexte iframe. Un PDF ouvre donc directement le partage natif (Fichiers, visionneuse PDF…) au lieu du visualiseur ; les photos restent affichées intégrées (fonctionnait bien dès le premier essai). Partage natif via Web Share API avec fichier, repli sur `window.open` si indisponible — utilisé à la fois pour l'ouverture directe des PDF et comme bouton de secours dans le visualiseur photo.

\- \*\*Sauvegarde étendue (version 2 du format `.zip`)\*\* : les documents sont exportés/importés au même titre que les photos (dossier `documents/` dans l'archive, avec le type MIME d'origine conservé). L'import reste compatible avec les sauvegardes version 1 (sans documents).

&#x20;

\- \*\*Bug corrigé : rectangle sombre pendant la transition ascenseur → salle\*\* : `.lift` (grille `auto 1fr`) réservait une rangée de la hauteur du lintel même quand celui-ci glissait hors champ (transform ne change pas le gabarit de la grille), laissant voir le fond de l'app par transparence. Fond `#050b16` (identique à `.shaft`) ajouté directement sur `.lift` pour combler cette rangée dans tous les cas.

&#x20;

\### Icône/logo de collection, étape 14

&#x20;

\- \*\*Toujours ré-encodée en PNG carré (128 px), quel que soit le format d'origine\*\* (SVG, PNG, JPEG, WebP acceptés à l'import) : évite de stocker/afficher du SVG brut (un SVG peut embarquer du script — risque de sécurité), et donne un rendu uniforme partout où l'icône est affichée en petit. Pas de recadrage : l'image est centrée dans le cadre carré (fond transparent) pour ne jamais couper un logo non carré.

\- \*\*Champ `icone?: Blob` directement sur `Salle`\*\* (pas de table séparée) : une seule icône par salle, remplacée en entier à chaque import — pas besoin de la richesse d'une table dédiée (plusieurs fichiers, historique) comme pour les documents.

\- \*\*Modifiable à la création \*\*ET\*\* après coup\*\* : champ optionnel dans le popup « Nouvelle salle » (AddEditSheet), et dans le popup « Renommer » de « Gérer les salles » (avec aperçu de l'icône actuelle et bouton « Retirer »).

\- \*\*Sauvegarde étendue (version 3 du format `.zip`)\*\* : comme `icone` est un `Blob`, il est exclu du JSON (un `Blob` ne se sérialise pas) et exporté à part (`salles/{id}/icone.png`), sur le même principe que les photos et documents. Import rétrocompatible avec les versions 1 et 2 (sans icônes).

&#x20;

\### Finitions — état vide des vitrines (étape 12)

&#x20;

\- \*\*Icône de salle réutilisée comme image par défaut\*\*, plutôt que des illustrations génériques par catégorie (abandonné, cf. specs.md § 6) : si un objet n'a pas de photo, sa vitrine (liste, accueil, fiche) affiche l'icône de sa salle, grisée et semi-transparente. Sans icône de salle, la vitrine reste vide comme avant — pas de nouveau placeholder à construire pour ce cas.

&#x20;

\### Mise en ligne pour installation PWA

&#x20;

\- \*\*Hébergement statique gratuit (GitHub Pages) plutôt qu'un hébergement payant\*\* (Hostinger ou équivalent) : l'app n'a aucun besoin serveur (pas de backend, pas de base de données côté serveur — tout est dans IndexedDB sur l'appareil), donc un hébergement payant résoudrait un problème qui n'existe pas ici. Seul besoin réel : une URL en HTTPS, exigée par les Service Workers pour s'activer (une adresse locale en HTTP simple, comme celle utilisée pour les tests via le réseau Wi-Fi, ne suffit pas à l'installation PWA complète).

\- \*\*`base: '/gold_mine/'` dans `vite.config.ts`\*\* (nom du dépôt GitHub `barbucky/gold_mine`) : GitHub Pages sert un dépôt de projet sous `https://<compte>.github.io/<dépôt>/`, pas à la racine. Le `start_url` et le `scope` du manifeste PWA sont alignés sur cette même base. Effet de bord à connaître : les adresses de test local (`npm run dev` / `npm run preview`) incluent désormais ce même préfixe (ex. `http://192.168.1.65:4173/gold_mine/`).

\- \*\*Déploiement automatique via GitHub Actions\*\* (`.github/workflows/deploy.yml`) : à chaque push sur `master`, build + publication automatique sur GitHub Pages. Nécessite une seule action manuelle côté utilisateur, une fois : dans les réglages du dépôt GitHub, Pages → Source → « GitHub Actions ».

\- \*\*Bug corrigé : écran noir à l'intro sur GitHub Pages\*\* : `src/components/Intro.tsx` (texture de la pièce dorée) et `src/components/FavoriteCoin.tsx` référençaient leurs images via un chemin absolu codé en dur (`/coin-texture-1024.png`, `/favicon-32.png`) — valide uniquement quand l'app est servie à la racine. Une fois servie sous `/gold_mine/` (GitHub Pages), ces chemins pointaient vers des fichiers inexistants : le chargement de texture échouait silencieusement (promesse rejetée, pas de `.catch()`), empêchant la suite de la construction de la scène 3D. Corrigé avec `import.meta.env.BASE_URL` (fourni par Vite, toujours correct quel que soit l'endroit où l'app est servie) au lieu d'un chemin en dur. `index.html` n'était pas concerné : Vite réécrit automatiquement les chemins absolus qui s'y trouvent au moment du build.

&#x20;

\### Finitions — chargement différé de Three.js (étape 12)

&#x20;

\- \*\*`estWebglDisponible` déplacée dans `src/intro/webgl.ts`\*\*, un fichier séparé sans dépendance à `three` : elle doit rester importable statiquement (utilisée dès le rendu de `Intro.tsx` pour décider si l'intro doit se jouer) sans entraîner tout Three.js avec elle — ce qui aurait été le cas si elle était restée dans `scene.ts` (`import * as THREE from 'three'` en tête de fichier).

\- \*\*`createIntroScene` chargée via `import()` dynamique\*\*, uniquement au moment où l'intro va réellement se jouer (ni en `prefers-reduced-motion`, ni sans WebGL). Résultat mesuré : le bundle principal passe de 957 Ko à 410 Ko ; Three.js (548 Ko) part dans un fichier séparé (`scene-*.js`), téléchargé en parallèle seulement quand nécessaire. Le type `IntroSceneHandle` reste importé normalement (`import type`), sans coût à l'exécution — seules les valeurs (fonctions/classes) ont un poids en JavaScript, pas les types, effacés à la compilation.

&#x20;

\### Marques suggérées et filtre par marque

&#x20;

\- \*\*`<datalist>` native plutôt qu'une table dédiée\*\* : les marques suggérées à la création d'un objet viennent directement des marques déjà utilisées dans les objets existants (`[...new Set(...)]`), pas d'une table `marques` séparée à gérer. Suffisant pour le besoin exprimé (uniformiser la saisie, filtrer) ; une table dédiée n'apporterait de valeur que pour un usage non demandé (renommer une marque partout d'un coup).

\- \*\*Filtre par marque dans « Mes collections »\*\*, à côté du tri existant, affiché seulement si la salle ouverte compte plus d'une marque. Réinitialisé à chaque changement de salle.

\- \*\*Indicateurs de la salle ouverte (nombre, total) suivent les filtres actifs\*\*, pas seulement la liste affichée — mention « (filtré) » ajoutée pour que ce ne soit jamais pris pour le total réel de la salle.

\- \*\*Filtre par année d'achat\*\*, même principe que le filtre marque (menu déroulant, sélection exacte — pas de plage), les deux filtres se cumulant (ET logique). Tri et filtres réorganisés : « Trier par » seul au-dessus (ordonne, ne réduit rien), les deux filtres groupés en dessous (réduisent la liste) — distinction volontaire entre les deux familles d'actions.

\- \*\*Filtre par champ personnalisé\*\* : évoqué comme amélioration possible plus tard, pas construit pour l'instant (pas de cas d'usage concret identifié).

&#x20;

\### Associations entre objets (étape 14)

&#x20;

\- \*\*Nouveau type de champ personnalisé « Associations »\*\*, troisième option à côté de Texte et Progression. Un objet peut référencer un autre objet existant de la collection (ex. un jeu → sa console). Valeur stockée : `{ genre: 'association', objetId }` — une référence par identifiant, jamais par nom, pour rester valide même si l'objet référencé est renommé.

\- \*\*Toutes les variantes de `ValeurChamp` portent désormais un tag `genre`\*\* (`'progression'` / `'association'`) plutôt que d'être devinées par les clés présentes (`'du' in valeur`) : plus explicite et plus sûr à mesure que le nombre de variantes grandit.

\- \*\*Sélecteur en deux temps à la saisie\*\* (collection, puis objet dans cette collection, avec vignette+nom+marque pour chaque choix) plutôt qu'une liste déroulante unique sur toute la collection — demandé explicitement : la liste de tous les objets toutes salles confondues serait illisible. Aucune association n'est permanente liée à une salle cible au niveau de la définition du champ ; le choix de collection se fait à chaque saisie de valeur.

\- \*\*Recherche inverse (« Objets liés »)\*\* sur la fiche de l'objet référencé : balaie tous les objets de la collection à la recherche d'un champ association pointant vers lui. Coût négligeable pour une collection personnelle (quelques centaines d'objets au plus).

\- \*\*Navigation interne à la fiche sans rejouer les animations d'ouverture\*\* (`naviguerVersObjet`, distincte de `open()`) : taper sur un objet associé ou lié met à jour le contenu affiché sans refermer/rouvrir le panneau, pour une transition plus douce qu'un aller-retour complet.

&#x20;

\- \*\*Bug corrigé : « + Nouvelle salle… » inactif sur une collection vide\*\* : sans salle existante, cette option devenait la seule du `<select>` « Salle », donc sélectionnée par défaut — taper dessus ne change pas la valeur, et un `<select>` HTML ne déclenche `onChange` que si la valeur sélectionnée change réellement. Corrigé en ajoutant une option vide (« Aucune salle pour l'instant ») qui devient le choix par défaut tant qu'aucune salle n'existe, pour que choisir « + Nouvelle salle… » soit toujours un vrai changement de valeur.

&#x20;

\### Petites finitions visuelles

&#x20;

\- \*\*« Salle » retiré de la ligne Emplacement\*\* sur la fiche objet : le numéro et le nom de la salle suffisent (ex. « I · Appareils photo »), le mot était redondant.

\- \*\*Barres de défilement masquées\*\* (`.app-main`, `.sheet`) : esprit app plutôt que page web, et évite qu'une barre de défilement visible (navigateur desktop, ou indicateur de défilement iOS) chevauche le bouton flottant « + » posé près du bord droit.

\- \*\*Contour de focus (`:focus-visible`) en décalage négatif\*\* (`-2px` au lieu de `+3px`) : le contour doré reste à l'intérieur de l'élément plutôt que de déborder au-delà — un élément collé au bord de l'écran avait sinon un contour visiblement coupé.

\- \*\*Bug corrigé : fond noir sur les vignettes de photos détourées\*\* : `originale` et `miniature` étaient toujours encodées en JPEG dans `db/photos.ts`, quelle que soit la photo — or JPEG n'a pas de canal alpha, donc une photo détourée (fond transparent) voyait sa transparence remplacée par du noir à l'encodage. Seule `detouree` était correctement encodée en PNG, ce qui explique pourquoi la fiche objet (qui utilise `detouree`) affichait la photo correctement alors que les vignettes partout ailleurs (qui utilisent toujours `miniature`) l'affichaient avec un fond noir. Corrigé en encodant `originale` et `miniature` en PNG dès que la photo est détectée comme détourée, au lieu de JPEG systématique. Ne corrige que les \*\*nouveaux\*\* imports — une photo déjà importée avant ce correctif doit être réimportée pour que sa vignette se régénère correctement.

&#x20;

\### Retours d'usage — marque, photo du formulaire, aération « Mes collections »

&#x20;

\- \*\*Bug corrigé : suggestions de marque invisibles sur iPhone\*\* : le `<datalist>` natif (ajouté à l'étape « Marques suggérées et filtre par marque ») ne fait tout simplement pas apparaître son menu déroulant de suggestions sur Safari iOS pour un champ texte — limite connue de WebKit, pas un bug du code. Remplacé par un composant d'auto-complétion fait main (liste déroulante positionnée sous le champ, ouverte au focus/fermée au blur), sur le même modèle visuel que le menu « ⋯ » déjà existant.

\- \*\*Bug corrigé : la photo du formulaire d'ajout persistait visuellement d'un objet à l'autre\*\* : un `<input type="file">` ne peut pas être piloté par React — remettre l'état (`photoFile`) à `null` ne vide pas l'affichage natif du nom de fichier choisi. Corrigé en gardant une référence (`ref`) directe sur l'input et en forçant `input.value = ''` à chaque réinitialisation du formulaire (nouvel objet) et à chaque ouverture en modification.

\- \*\*Aération de « Mes collections »\*\* : les blocs d'une salle ouverte (en-tête, tri, filtres, liste) et la liste des salles n'avaient pas d'espacement vertical cohérent entre eux (divs sans classe). Réutilisation de `.floor` (`display:grid; gap:22px`), déjà utilisée pour ce même rôle dans Statistiques, plutôt que d'inventer une nouvelle classe.

&#x20;

\### Wishlist, nouvel étage (étape 15)

&#x20;

\- \*\*Table Dexie `souhaits` séparée de `objets`\*\* (schéma v4), plutôt qu'un objet classique marqué par un indicateur « souhait » : un souhait n'a que 5 champs (nom, marque, salle visée, prix visé, visualisation), très loin des ~15 champs d'un objet (inventaire, provenance, description, champs personnalisés…). Mélanger les deux aurait obligé à exclure les souhaits de chaque calcul existant (totaux, statistiques, accueil, filtres) au lieu de bénéficier de cette séparation gratuitement.

\- \*\*Liste à plat\*\*, sans navigation par salle façon « Mes collections » : une wishlist se consulte comme une liste de courses, pas comme un musée organisé par vitrines. La salle visée reste visible comme simple étiquette sur chaque carte.

\- \*\*Champ « Visualisation » (URL produit) propre à la wishlist\*\*, pas repris sur l'objet classique : perdu volontairement à la conversion plutôt que d'ajouter un champ permanent à tous les objets pour un usage qui n'a de sens qu'avant l'achat.

\- \*\*Conversion différée à l'enregistrement\*\* : cocher « Acheté » ouvre directement le formulaire classique (`AddEditSheet.openFromSouhait`) prérempli (nom, marque, salle, prix, photo reprise sans réimport via `copierPhotoSouhaitVersObjet`), mais le souhait n'est supprimé qu'au moment où l'objet est réellement enregistré — fermer le formulaire sans enregistrer laisse le souhait intact. Évite de perdre un souhait pour un simple tap accidentel sur la case.

\- \*\*`Photo.objetId` et `Photo.souhaitId` optionnels et mutuellement exclusifs\*\* sur la même table (plutôt qu'une table de photos dédiée à la wishlist) : la logique de traitement d'image (redimensionnement, détection de détourage) est strictement identique pour les deux, seule la clé étrangère change.

\- \*\*Champ Marque et sélecteur de Salle (avec « + Nouvelle salle… ») extraits en composants partagés\*\* (`ChampMarque`, `ChampSalle`) entre le formulaire classique et celui de la wishlist : la logique (autocomplétion, création de salle à la volée avec icône) était jusqu'ici interne à `AddEditSheet` — l'utiliser une seconde fois sans dupliquer ~130 lignes justifiait l'extraction.

\- \*\*Ascenseur à nouveau sur 4 étages\*\* (R, Collections, Wishlist, Statistiques) : coïncidence utile, le CSS du pied de page était resté en grille à 4 colonnes depuis l'étage « Ajouter » de la maquette d'origine (retiré à l'étape 1) — les boutons se recentrent donc sans aucune retouche de style.

\- \*\*Robustesse sauvegarde (version 4 du format `.zip`)\*\* : les souhaits et leurs photos sont exportés/importés comme le reste. Au passage, le nom de fichier d'une photo dans l'archive reflète maintenant son encodage réel (`.png` pour une photo détourée, `.jpg` sinon) au lieu d'un `.jpg` systématique — et l'import accepte les deux extensions pour rester compatible avec les sauvegardes antérieures.

\- \*\*Bug corrigé : étage Wishlist qui plantait toute l'app à l'ouverture\*\* (`SchemaError: KeyPath creeLe on object store souhaits is not indexed`) : le schéma Dexie v4 indexait `souhaits` uniquement par `salleId`, alors que `floors/Wishlist.tsx` trie la liste par date d'ajout (`orderBy('creeLe')`) — un champ non indexé ne peut pas servir de clé de tri côté IndexedDB. Une erreur non interceptée pendant le rendu démonte tout l'arbre React (aucune limite d'erreur posée) : l'ascenseur fermait ses portes puis restait bloqué fermé, l'app entière disparaissant derrière un fond bleu vide. Corrigé en \*\*version 5\*\* du schéma (`souhaits: '++id, salleId, creeLe'`) — une nouvelle version était nécessaire plutôt qu'une correction de la v4 en place, le navigateur de test ayant déjà créé la v4 cassée localement.

&#x20;

\### Finitions — vignettes, résolution photo, prix d'une série

&#x20;

\- \*\*Vignettes agrandies\*\* (104 → 128 px) dans « Mes collections » et la Wishlist, pour mieux distinguer les objets d'un coup d'œil. L'accueil garde sa propre taille (`.rcard .vit-svg`), non concerné.

\- \*\*Miniature stockée à 400 px\*\* (au lieu de 300) pour rester nette sur écran Retina ×3 à la nouvelle taille d'affichage (128 px). Ne s'applique qu'aux \*\*nouvelles\*\* photos importées, comme pour les précédents ajustements du pipeline photo.

\- \*\*Prix d'une série « progression » : séparé entre liste et fiche\*\* — jusqu'ici `valeurAchatUnitaire` (prix × volumes possédés) servait à la fois dans « Mes collections », l'accueil \*\*et\*\* la fiche objet, ce qui masquait le prix réellement entré par volume. Désormais la fiche objet affiche `objet.prixAchat` brut (le prix d'un volume, tel que saisi) ; « Mes collections » et l'accueil continuent d'afficher le total de la série (`valeurAchatUnitaire`, inchangé) — ex. 12 tomes à 10 € : 120 € dans les listes, 10 € sur la fiche.

\- \*\*Total de la Wishlist mis en valeur\*\* : police légèrement agrandie, seule la valeur du total en gras (pas le nombre de souhaits) — cohérent avec `.it-price` ailleurs dans l'app. Le total suivait déjà le filtre par collection (calculé sur la liste filtrée), pas seulement l'affichage visuel.

&#x20;

\---

&#x20;

\## V1 validée — début de la V2 (étapes 16 à 20)

&#x20;

\### Champ « Localisation » (étape 16)

&#x20;

\- \*\*Champ `localisation?: string`\*\* sur `Objet`, optionnel, pas de migration Dexie (comme `reference`) : emplacement physique de l'objet (ex. « Vitrine salon », « Carton grenier 3 »). Affiché sur la fiche objet entre Référence et Provenance.

&#x20;

\### Suggestions sur les champs personnalisés texte (étape 17)

&#x20;

\- \*\*`ChampMarque` généralisé en `ChampAutocomplete`\*\*, réutilisable : même composant pour le champ Marque et pour tout champ personnalisé de type Texte. Les suggestions viennent des valeurs déjà saisies pour un champ de \*\*même nom\*\*, tous objets et toutes salles confondus (pas scopé à la salle courante) — même principe que les marques, sans case à cocher à activer par champ.

&#x20;

\### Décompte incluant les tomes d'une série (étape 18)

&#x20;

\- \*\*❌ Annule une décision antérieure\*\* (section « Nombre d'exemplaires » ci-dessus) qui disait explicitement : « la progression ne change que la valeur, jamais le nombre d'objets ». Demandé explicitement par l'utilisateur, avec portée élargie à toute l'app (pas seulement « Mes collections ») pour qu'un même objet affiche toujours le même nombre partout.

\- \*\*`quantiteTotale` exportée\*\* depuis `lib/valeurObjet.ts` (anciennement la fonction interne `multiplicateur`, qui servait déjà aux totaux de valeur) : nombre d'exemplaires × volumes possédés d'une série. Remplace `quantiteObjet` dans tous les indicateurs de comptage (« Mes collections », tuiles de l'accueil, Statistiques) — `quantiteObjet` reste utilisée seule là où seule la quantité d'exemplaires compte (prix unitaire).

&#x20;

\### Glisser-déposer pour réordonner (étapes 19 et 20)

&#x20;

\- \*\*Librairie `@dnd-kit` (core + sortable + utilities)\*\* plutôt qu'une implémentation fait maison : gère déjà les cas tactiles délicats sur iPhone (distinguer glisser du défilement normal de la liste), au prix d'une dépendance (~45 Ko ajoutés au bundle principal après mesure — plus que les 10-15 Ko estimés avant d'installer). Intégrée au build comme toute dépendance du projet : aucun accès réseau à l'usage, fonctionne hors ligne comme le reste.

\- \*\*Poignée de glisser dédiée\*\* (`DragHandle`, grise, icône à 6 points), séparée du bouton qui ouvre la salle/le souhait : évite tout conflit entre « taper pour ouvrir » et « glisser pour réordonner ». `touch-action: none` sur la poignée, nécessaire pour que le geste tactile soit capté par la librairie plutôt que par le défilement du navigateur.

\- \*\*Renumérotation des salles identique à la suppression\*\* : glisser une salle recalcule `ordre` \*\*et\*\* `numero` (chiffres romains) pour toutes les salles, sur le même principe déjà en place pour `supprimerSalle`. Nouvelle fonction `reordonnerSalles(idsOrdonnes)`.

\- \*\*Nouveau champ `ordre` sur `Souhait`\*\* (schéma Dexie v6, avec migration qui déduit un rang initial à partir de l'ancien tri par date pour les souhaits déjà en base) : la wishlist n'avait jusqu'ici aucune notion d'ordre manuel, seulement un tri par date d'ajout. \*\*Un nouveau souhait est ajouté en bas de la liste\*\* (priorité la plus basse par défaut) plutôt qu'en haut — l'utilisateur remonte lui-même ce qui devient urgent.

\- \*\*Réordonnancement désactivé si un filtre par collection est actif\*\* (`useSortable({ disabled })`, poignée grisée) : glisser un souhait dans une liste filtrée serait ambigu (où l'insérer dans la liste complète non filtrée ?) — on ne réordonne que la liste entière, sans filtre.

&#x20;

\### Filtre par champ personnalisé (demandé après coup, étape 21)

&#x20;

\- \*\*Limité aux champs de type Texte\*\* : une « Progression » ou une « Association » n'ont pas de valeur discrète simple à proposer dans un menu déroulant comme marque/année — seuls les champs Texte (ex. « Groupe » sur une salle CD) proposent un filtre. Comble la décision laissée ouverte à l'étape « Marques suggérées et filtre par marque » (« pas de cas d'usage concret identifié ») : l'usage concret est arrivé avec les champs personnalisés texte réutilisés (étape 17).

\- \*\*Un menu par champ Texte défini sur la salle\*\*, affiché seulement si ce champ compte plus d'une valeur distincte parmi les objets de la salle (même règle que marque/année), tous combinés en ET logique.

&#x20;

\### Carte d'en-tête de la Wishlist (finition)

&#x20;

\- \*\*La lueur dorée de l'étage Wishlist, initialement étalée sur tout l'écran, resserrée en carte dédiée\*\* (`.wish-header`, titre + total) à coins arrondis et bordure en dégradé doré — même traitement que le formulaire (`.sheet--wishlist`). La liste de souhaits en dessous reste en affichage plat classique, non encadrée.

\- \*\*Bordure en dégradé remplacée par une ombre\*\* (carte d'en-tête \*\*et\*\* formulaire) : un `box-shadow` combinant une ombre sombre (relief) et une lueur dorée diffuse (`rgba(201,164,92,…)`, même teinte que partout ailleurs dans l'app) plutôt qu'un trait de bordure — même gamme de couleurs, rendu plus doux. Sur le formulaire, ce `box-shadow` redéfinit entièrement celui de `.sheet` (non cumulatif en CSS) : l'ombre de relief d'origine y est donc reprise explicitement dans la nouvelle valeur pour ne pas la perdre.

&#x20;

\### Décompte avec tomes : partiellement annulé (étape 18 corrigée)

&#x20;

\- \*\*❌ Annule partiellement l'étape 18\*\* : à l'usage, compter les tomes d'une série dans « Mes collections » et l'accueil ne semblait \*\*pas logique\*\* à l'utilisateur (une ligne de la liste = un objet, pas N tomes). \*\*« Mes collections » et l'accueil reviennent à `quantiteObjet`\*\* (quantité d'exemplaires seule, tomes exclus) ; \*\*Statistiques garde `quantiteTotale`\*\* (tomes inclus) — un même objet peut donc de nouveau afficher des nombres différents entre Mes collections/Accueil (vue « objets physiques ») et Statistiques (vue « volumes réellement possédés »), et c'est voulu : les deux questions ne sont pas les mêmes.

&#x20;

\### Total de la série et jauge de progression (étape 22)

&#x20;

\- \*\*Champ `total?: number` ajouté à `ValeurProgression`\*\*, optionnel, pas de migration Dexie (stocké dans `details`, non indexé). Sans lui, le champ progression se comporte exactement comme avant (bascule manuelle « Série complète »).

\- \*\*Avec un total renseigné, `complet` est déduite automatiquement\*\* (`au >= total`) au lieu d'être une bascule manuelle — évite une incohérence entre une jauge affichant 100 % et une case à cocher qui dirait le contraire. La bascule manuelle disparaît du formulaire dès que le total est rempli, remplacée par la jauge.

\- \*\*Jauge simple en CSS\*\* (`.jauge`/`.jauge-remplissage`, dégradé doré sur fond `--line`) plutôt qu'un graphique SVG comme dans Statistiques : affichage ponctuel sur un seul champ, pas besoin de la mécanique de graphique existante. Affichée sur le formulaire (aperçu en direct pendant la saisie) et sur la fiche objet.

\- \*\*Ne change pas le calcul du nombre de tomes \*\*possédés\*\*\*\* (`nombrePossede`, toujours `au − du + 1`) : `total` est une information d'affichage (où en est la collection par rapport à l'objectif), pas un nouveau multiplicateur de valeur ou de comptage.

\- \*\*Finition de la jauge\*\* : repassée en version plus fine (4 px) et positionnée en absolu (`inset:0` + `width` en ligne) plutôt qu'un simple `height:100%` en flux normal — garantit que le remplissage colle exactement aux bords de la piste (haut/bas/gauche), sans dépendre d'une hauteur de ligne ou d'un `overflow` pour paraître centré.

\- \*\*Jauge compacte reprise sur la tuile d'objet de « Mes collections »\*\* (`.it-jauge`, sous le nom/la marque) dès qu'un total est renseigné — visible sans ouvrir la fiche. N'apparaît pas sur l'accueil ni la wishlist (non demandé).

\- \*\*Bug corrigé : jauge de la fiche objet bien plus épaisse que prévu (22,8 px au lieu de 2 px), malgré un CSS en apparence correct\*\* : `.d-facts div` utilisait un sélecteur \*\*descendant\*\* (espace) plutôt qu'\*\*enfant direct\*\* (`>`), pensé à l'origine pour ne cibler que les lignes de fait (`<div><dt>/<dd></div>`) juste sous `.d-facts` — mais un sélecteur descendant matche n'importe quel `<div>` imbriqué à n'importe quelle profondeur, y compris `.jauge` niché plus bas dans le `<dd>`. Elle héritait donc de `padding-block: 11px` destiné aux lignes, pas à la jauge (confirmé via le modèle de boîte de l'inspecteur : hauteur de contenu 0, padding 11 + 11). Corrigé en `.d-facts > div`. Diagnostic entièrement fait à distance (navigation privée pour écarter le cache/service worker, comparaison du CSS/JS réellement servi par le serveur local, puis lecture du modèle de boîte fournie par l'utilisateur) — utile si un bug similaire se reproduit avec un autre sélecteur descendant trop large dans ce fichier.

\- \*\*Jauge de la fiche, ajustements finaux\*\* : hauteur relevée de 2 à 5 puis 9 px (« trop petite » à l'usage une fois le vrai bug corrigé). Une tentative d'empiler le libellé « TOMES » au-dessus du contenu (pour laisser la jauge prendre toute la largeur de la carte) a été \*\*refusée\*\* — casse l'alignement avec les autres lignes de faits (Emplacement, Provenance…), jugé plus important que la largeur. Une réduction de la colonne de libellé (7,5rem → 6rem) pour cette seule ligne a aussi été refusée, même raison (désaligne « Tome X sur Y » par rapport aux autres valeurs). \*\*Largeur finalement doublée\*\* (`width: 200%`) en laissant déborder au-delà de sa colonne : `body { overflow: hidden }` (déjà en place) garantit qu'aucun débordement ne peut dépasser la page, donc pas de risque de défilement horizontal cassé.

&#x20;

\### Menu « ⋯ » réduit, valeur estimée affichée sur la fiche (étape 23)

&#x20;

\- \*\*« Déplacer vers une autre salle » et « Partager » retirés du menu « ⋯ »\*\* (fiche objet) : jugés inutiles à l'usage. Ne restent que Modifier et Supprimer. Question ouverte § 9.6 tranchée en conséquence.

\- \*\*`prixRevente` (valeur estimée) affichée sur la fiche objet uniquement\*\*, à côté du prix d'achat, dans une pastille de même forme (`.pill`) mais de couleur distincte (`var(--muted)`, un bleu-gris déjà utilisé ailleurs dans l'app, plutôt qu'une nouvelle couleur hors palette) avec la mention « Est. » en petites capitales devant le montant — reste dans la palette bleu nuit + or (règle non négociable), la distinction se fait par la teinte \*\*dans\*\* la palette, pas par une couleur ajoutée. Ne s'affiche que si `prixRevente` est renseigné. N'apparaît pas dans les listes (Mes collections, Accueil) — seule la fiche, comme demandé.

&#x20;

\### Suivi « consommé » et note, pour les collections consommables (ex. vins) — étape 24

&#x20;

\- \*\*Fonctionnalité générique activable par salle\*\* (`Salle.suiviConsommable`, bascule dans « Gérer les salles » → Renommer), plutôt que codée en dur pour une salle nommée « Vins » : cohérent avec le reste de l'app (champs personnalisés, progression, associations sont déjà tous des mécanismes génériques activés par salle), et réutilisable plus tard pour une autre collection consommable (whisky, parfums…) sans rien recoder. L'utilisateur ne l'active que sur sa salle Vins.

\- \*\*`Objet.consomme?: boolean`\*\* : un objet consommé \*\*sort des totaux actifs partout\*\* (nombre d'objets et valeur, dans « Mes collections », l'accueil et les statistiques) mais reste visible, grisé (`opacity:.45/.55` + `grayscale`), dans la liste de sa salle et sur sa propre fiche — jamais masqué, pour garder l'historique (note, prix, domaine…) consultable. Portée volontairement large (pas seulement « Mes collections » comme demandé initialement) pour qu'un objet consommé affiche toujours la même histoire partout, par cohérence avec la décision prise pour l'étape 18.

\- \*\*Icône dédiée : un bouchon de liège\*\* (`CorkToggle`), pas une variante de la pièce des favoris — même logique de couleur (gris = en cave, doré = consommé) mais une forme totalement différente pour ne jamais confondre les deux marqueurs, qui peuvent cohabiter sur le même objet (un vin favori peut aussi être consommé).

\- \*\*`Objet.note?: number` (1 à 10)\*\*, saisi via un stepper dans le formulaire (uniquement affiché si la salle a activé le suivi), affiché sur la fiche sous forme de jauge — réutilise directement le composant jauge construit pour la progression des séries, plutôt que d'inventer un nouveau widget de notation (étoiles explicitement exclues par la règle des favoris, qui s'applique par analogie ici pour éviter toute confusion visuelle avec un système de notation à étoiles classique).

\- \*\*Les deux icônes d'action (favori + bouchon) s'empilent dans la même colonne étroite\*\* (`.item-actions`, repris identique sur la fiche et dans la liste) plutôt que d'élargir la ligne : évite de perturber la mise en page des salles qui n'activent pas le suivi.

\- \*\*Bascule déplacée de « Renommer » vers « Champs »\*\* (dans « Gérer les salles ») : jugé peu intuitif dans le dialogue de renommage, qui ne concerne que numéro/nom/icône. « Champs » est l'endroit où se configurent déjà les autres mécanismes optionnels par salle (champs personnalisés) — un meilleur voisinage logique, même si le suivi consommable n'est techniquement pas un « champ personnalisé ».

\- \*\*Bouchon recoloré aux teintes naturelles du liège\*\* (brun clair/beige, fixe dans le SVG) plutôt que le couple gris/or des favoris : couleur naturelle tant que l'objet est en cave, grisé (`grayscale` + assombri) une fois consommé/archivé — le changement d'état passe par un filtre CSS, pas par un changement de teinte de remplissage.

&#x20;

\### Remonter vers la collection depuis la fiche objet (étape 25)

&#x20;

\- \*\*La ligne « Emplacement » de la fiche devient un lien tappable\*\*, plutôt qu'un nouveau bouton dédié : ferme la fiche et ouvre directement la bonne salle dans « Mes collections », quel que soit l'étage d'où la fiche a été ouverte (pas seulement l'accueil). Même principe que les liens « Associations »/« Objets liés » déjà cliquables sur la fiche.

\- \*\*Salle cible passée en prop à `Collections`, lue une seule fois à l'initialisation de son état\*\* (`useState(salleInitiale ?? null)`) plutôt qu'avec un `useEffect` réactif : `Collections` est de toute façon démonté/remonté à chaque fois qu'on quitte puis revient sur cet étage (rendu conditionnel par type de composant dans `renderFloor`), donc lire la prop une seule fois au montage suffit — pas besoin d'un ref impératif ni d'un effet. Réinitialisée à `null` côté `App` juste après la navigation, pour qu'un passage ultérieur par le bouton d'ascenseur normal rouvre bien la liste des salles plutôt que de rouvrir la même salle par erreur.

&#x20;

\### Note en étoiles plutôt qu'un nombre (étape 26)

&#x20;

\- \*\*`Objet.note` passe d'un entier 1-10 (stepper) à un nombre 0,5-10 par pas de 0,5, affiché/saisi en étoiles\*\* (10 étoiles, demi-étoile possible, ex. 9,5/10) — demandé explicitement après usage du stepper numérique. Composant `StarRating` dédié, séparé de la pièce des favoris et du bouchon consommé (aucune confusion possible entre les trois marqueurs, chacun avec sa propre forme).

\- \*\*Chaque étoile est une seule icône SVG avec deux zones tactiles invisibles superposées\*\* (moitié gauche = `rang − 0,5`, moitié droite = `rang`) plutôt que deux étoiles séparées par position : plus simple à dessiner (une seule icône, remplissage par `clipPath` plutôt que deux variantes d'image), et la demi-étoile se rend par un simple rectangle de largeur 50 % clippé sur l'étoile dorée, superposé à l'étoile grise de fond.

\- \*\*Affichage en lecture seule sur la fiche\*\* (pas de `onChange` fourni à `StarRating`) : les zones tactiles ne sont rendues que si un gestionnaire de changement est passé, donc le même composant sert à la fois d'affichage (fiche) et de saisie (formulaire) sans code dupliqué.

&#x20;

\### Note directement sur la fiche + dégradé de couleur (étape 27)

&#x20;

\- \*\*La ligne « Note » est désormais toujours affichée sur la fiche\*\* dès que la salle a le suivi consommable activé (plus seulement si une note existe déjà), et devient \*\*interactive\*\* (`onChange` fourni, mêmes zones tactiles que le formulaire) : on note directement depuis la fiche, en plus du formulaire « Modifier » qui reste disponible. Sans note encore saisie, les étoiles démarrent toutes vides (valeur 0) — tapoter dessus enregistre immédiatement via `modifierObjet`, même principe que la bascule « Série complète ».

\- \*\*Dégradé de couleur à 4 paliers sur les étoiles remplies\*\*, calculé dans `StarRating` à partir de la note globale (pas par étoile individuelle) : \*\*❌ demande initiale refusée\*\* (rouge foncé → rouge → orange → or) — contredit explicitement la règle non négociable « bleu nuit + or, aucune couleur en dur » (CLAUDE.md). Confirmé avec l'utilisateur, remplacé par un dégradé \*\*dans\*\* la palette existante : `--muted` (bleu-gris, note ≤ 3) → `--brass-lo` (≤ 5) → `--brass` (≤ 8) → `--brass-hi` (> 8, inchangé) — uniquement des variables déjà utilisées ailleurs dans l'app, aucune couleur neuve.

\- \*\*Écart d'opacité ajouté en complément de la teinte\*\* (0,45 → 0,65 → 0,85 → 1) : les paliers voisins (notamment 5-8 vs 8-10) se distinguaient trop peu par la seule couleur — l'opacité croissante accentue la progression sans introduire de nouvelle teinte. Dernier palier recalé pour inclure la borne 8 elle-même (`< 8` / `>= 8`, plutôt que `<= 8` / `> 8`).

&#x20;

\- \*\*Bug corrigé : le formulaire d'ajout/souhait rouvre toujours en bas de page\*\* : le panneau (`.sheet`) reste dans le DOM entre deux ouvertures (juste masqué), donc sa position de défilement interne persiste d'une utilisation à l'autre — après avoir rempli et soumis un long formulaire, le réouvrir affichait la fin du formulaire précédent. Corrigé par un `scrollTo(0, 0)` explicite à chaque ouverture (`AddEditSheet` et `WishlistSheet`, nouveau objet, depuis un souhait, et modification).



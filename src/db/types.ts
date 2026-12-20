export type TypeChamp = 'texte' | 'progression' | 'association'

export type ChampPersonnalise = {
  nom: string
  type: TypeChamp
}

/** Progression d'une série (ex. mangas) : tomes possédés du n° `du` au n° `au`. Avec `total`
 *  (nombre de tomes existants, optionnel), `complet` est déduite automatiquement (`au >= total`)
 *  et une jauge de progression peut être affichée ; sans `total`, `complet` reste une bascule manuelle. */
export type ValeurProgression = { genre: 'progression'; du: number; au: number; total?: number; complet: boolean }

/** Référence vers un autre objet de la collection (ex. la console sur laquelle un jeu fonctionne). */
export type ValeurAssociation = { genre: 'association'; objetId: number }

/** Valeur d'un champ personnalisé : texte libre, progression d'une série, ou association vers un autre objet. */
export type ValeurChamp = string | ValeurProgression | ValeurAssociation

export type Salle = {
  id?: number
  numero: string // "I", "II"…
  nom: string
  ordre: number
  creeLe: Date
  /** Gabarit de champs proposés à l'ajout d'un objet de cette salle. */
  champsPersonnalises: ChampPersonnalise[]
  /** Logo/icône de la collection (toujours ré-encodé en PNG carré à l'import, quel que soit le format d'origine). */
  icone?: Blob
  /** Active le suivi « consommé » (bascule + grisage, bouchon) et la note (1-10) sur les objets
   *  de cette salle — pensé pour une collection de produits consommables (ex. vins). */
  suiviConsommable?: boolean
}

export type Objet = {
  id?: number
  salleId: number
  nom: string
  marque: string
  /** Nombre d'exemplaires identiques possédés (ex. 2 paires de lunettes identiques). Défaut 1. */
  quantite?: number
  /** Texte libre affiché, ex. "Circa 1956". */
  dateAffichee: string
  /** Année de fabrication/création de l'objet (distincte de l'achat), pas toujours connue. */
  anneeCreation?: number
  achatMois?: number
  achatAnnee?: number
  /** Dernière année d'achat si l'acquisition s'est étalée sur plusieurs années (ex. série de mangas) — sert à répartir la valeur dans les statistiques, pas à l'affichage courant. */
  achatAnneeFin?: number
  /** Centimes, EUR. */
  prixAchat: number
  /** Centimes, EUR. */
  prixRevente?: number
  provenance: string
  /** Référence libre (ex. référence constructeur/catalogue), distincte du n° d'inventaire. */
  reference?: string
  /** Emplacement physique de l'objet (ex. "Vitrine salon", "Carton grenier 3"). */
  localisation?: string
  inventaire: string
  description: string
  favori: boolean
  /** Marqué « consommé » (ex. bouteille bue) — n'est plus compté dans les totaux actifs de la
   *  salle, mais reste visible (grisé) dans la liste. Seulement pertinent si la salle a activé
   *  `suiviConsommable`. */
  consomme?: boolean
  /** Note en étoiles sur 10, par pas de 0,5 (ex. 9,5), ex. pour se souvenir d'un domaine à racheter. */
  note?: number
  creeLe: Date
  modifieLe: Date
  /** Champs personnalisés propres à cet objet (clé → valeur). */
  details: Record<string, ValeurChamp>
}

/** Photo d'un objet de collection OU d'un souhait (wishlist) — les deux champs sont mutuellement exclusifs. */
export type Photo = {
  id?: number
  objetId?: number
  souhaitId?: number
  originale: Blob
  detouree: Blob | null
  miniature: Blob
  largeur: number
  hauteur: number
  estDetouree: boolean
}

/** Objet souhaité (wishlist, étape 15) — pas encore acquis. Converti en `Objet` à l'achat. */
export type Souhait = {
  id?: number
  nom: string
  marque: string
  /** Collection visée une fois l'objet acheté. */
  salleId: number
  /** Centimes, EUR — prix visé. */
  prixAchat: number
  /** URL vers la page du produit (boutique, annonce…), propre à la wishlist. */
  visualisation?: string
  /** Rang de priorité (0 = le plus prioritaire), réordonnable par glisser-déposer. */
  ordre: number
  creeLe: Date
}

/** Facture/document attaché à un objet (specs.md § 7bis) — photo ou PDF uniquement. */
export type PieceJointe = {
  id?: number
  objetId: number
  type: 'photo' | 'pdf'
  fichier: Blob
  nomFichier: string
  tailleOctets: number
  ajouteLe: Date
}

export type Reglage = {
  cle: string
  valeur: unknown
}

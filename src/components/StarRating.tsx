import { useId } from 'react'

type StarRatingProps = {
  /** Note de 0,5 à 10, par pas de 0,5. */
  value: number
  /** Omis : affichage seul (fiche). Fourni : étoiles tapables (formulaire). */
  onChange?: (value: number) => void
}

const ETOILE = 'M10 1.5l2.47 5.4 5.93.6-4.47 4.02 1.28 5.83L10 14.6l-5.21 2.75 1.28-5.83L1.6 7.5l5.93-.6z'
const NB_ETOILES = 10

/** Teinte des étoiles remplies selon la note globale — dégradé du bleu-gris neutre (note
 *  faible) vers le doré plein déjà utilisé ailleurs dans l'app (note de 8 à 10), en 4 paliers,
 *  sans sortir de la palette bleu nuit + or (uniquement des variables déjà existantes). */
function couleurNote(value: number): string {
  if (value <= 3) return 'var(--muted)'
  if (value <= 5) return 'var(--brass-lo)'
  if (value < 8) return 'var(--brass)'
  return 'var(--brass-hi)'
}

/** Opacité associée à chaque palier — accentue l'écart entre paliers voisins (ex. 5-8 vs 8-10),
 *  qui se distinguaient trop peu par la seule teinte. */
function opaciteNote(value: number): number {
  if (value <= 3) return 0.45
  if (value <= 5) return 0.65
  if (value < 8) return 0.85
  return 1
}

/** Note en étoiles (sur 10, pas de 0,5) — jamais pour les favoris (réservés à la pièce de l'app),
 *  uniquement pour noter un objet d'une salle au suivi consommable activé (ex. un vin). */
export function StarRating({ value, onChange }: StarRatingProps) {
  const idBase = useId()
  const couleur = couleurNote(value)
  const opacite = opaciteNote(value)

  return (
    <div className="star-rating" role={onChange ? 'slider' : undefined} aria-valuemin={0.5} aria-valuemax={10} aria-valuenow={value}>
      {Array.from({ length: NB_ETOILES }, (_, i) => {
        const rang = i + 1
        const remplissage = Math.max(0, Math.min(1, value - i))
        const clipId = `${idBase}-${rang}`
        return (
          <span className="star-slot" key={rang}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d={ETOILE} fill="var(--line)" />
              {remplissage > 0 && (
                <>
                  <clipPath id={clipId}>
                    <rect x={0} y={0} width={20 * remplissage} height={20} />
                  </clipPath>
                  <path d={ETOILE} fill={couleur} opacity={opacite} clipPath={`url(#${clipId})`} />
                </>
              )}
            </svg>
            {onChange && (
              <>
                <button
                  type="button"
                  className="star-hit star-hit--left"
                  aria-label={`${rang - 0.5} étoiles sur 10`}
                  onClick={() => onChange(rang - 0.5)}
                />
                <button
                  type="button"
                  className="star-hit star-hit--right"
                  aria-label={`${rang} étoiles sur 10`}
                  onClick={() => onChange(rang)}
                />
              </>
            )}
          </span>
        )
      })}
    </div>
  )
}

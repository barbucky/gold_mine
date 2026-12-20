import { useRef } from 'react'
import { useReducedMotion } from '../lib/useReducedMotion'

type CorkToggleProps = {
  pressed: boolean
  label: string
  onToggle: () => void
}

/** Bouchon de liège : marque un objet consommable (ex. une bouteille de vin) comme
 *  « consommé ». Toujours aux couleurs naturelles du liège (brun clair/beige) — estompé
 *  tant que l'objet est encore en cave, pleinement coloré avec une lueur une fois consommé.
 *  Forme distincte de la pièce des favoris pour ne jamais les confondre. */
export function CorkToggle({ pressed, label, onToggle }: CorkToggleProps) {
  const corkRef = useRef<SVGSVGElement>(null)
  const reducedMotion = useReducedMotion()

  function handleClick() {
    if (!reducedMotion && corkRef.current) {
      corkRef.current.animate(
        [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(-18deg) scale(1.15)', offset: 0.5 }, { transform: 'rotate(0deg) scale(1)' }],
        { duration: 360, easing: 'cubic-bezier(.3,.7,.3,1)' },
      )
    }
    onToggle()
  }

  return (
    <button className="mark cork-toggle" type="button" aria-pressed={pressed} aria-label={label} onClick={handleClick}>
      <svg className="cork" ref={corkRef} viewBox="0 0 20 20" aria-hidden="true">
        <ellipse cx={10} cy={5} rx={6} ry={2.6} fill="#e3c398" />
        <rect x={5.5} y={5} width={9} height={11} rx={1.5} fill="#d2a86a" />
        <ellipse cx={10} cy={16} rx={4.5} ry={1.8} fill="#c69a5c" />
        <path d="M6.5 8h7M6.5 11h7M6.5 14h7" stroke="#8b6239" strokeWidth={0.8} fill="none" opacity={0.55} />
      </svg>
    </button>
  )
}

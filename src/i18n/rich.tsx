import { Fragment } from 'react'

// Frases com destaques vêm como lista: posições pares são texto comum e as
// ímpares levam a cor de destaque. Assim cada idioma põe o destaque onde a
// palavra cai na sua própria frase.
export function rich(parts: string[], Tag: 'strong' | 'span' = 'span') {
  return parts.map((part, i) =>
    i % 2 ? (
      <Tag key={i} className="accent">
        {part}
      </Tag>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  )
}

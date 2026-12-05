// Teinte douce associée à chaque prestation (même ordre que services.items).
// Partagée par le bandeau des prestations et la section Services.
export const serviceTints = [
  { num: 'text-olive', chip: 'bg-olive-light', border: 'border-olive' },
  { num: 'text-steel', chip: 'bg-steel-light', border: 'border-steel' },
  { num: 'text-graphite', chip: 'bg-graphite-light', border: 'border-graphite' },
  { num: 'text-brass', chip: 'bg-brass-light', border: 'border-brass' },
  { num: 'text-olive-dark', chip: 'bg-olive-light', border: 'border-olive-dark' },
]

export const tintAt = (i) => serviceTints[i % serviceTints.length]

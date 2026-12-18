
export interface PointOfInterest {
  id: number
  name: string
  description: string
  category: string
  lat: number
  lng: number
  image?: string
}

//Categorie
// 1. AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE
// 2. AMBIENTE E TUTELA DEGLI ANIMALI
// 3. ASSISTENZA SOCIALE E INCLUSIONE
// 4. COOPERAZIONE SOCIALE E SERVIZI ALLA PERSONA
// 5. CULTURA, ARTE, MUSICA E SPETTACOLO
// 6. DIRITTI, CITTADINANZA E RAPPRESENTANZA
// 7. ISTRUZIONE, FORMAZIONE E RICERCA
// 8. RELIGIONE E COMUNITÀ
// 9. SALUTE, SOCCORSO E PREVENZIONE
// 10. TURISMO, TERRITORIO E PROMOZIONE LOCALE
// 11. VOLONTARIATO, PROTEZIONE CIVILE E SOLIDARIETÀ

// GENERAZIONE D'IDEE
// {
//   id: 1,
//   name: 'Punto 1',
//   description: 'Associazione dove si fanno tante cose belle.',
//   category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
//   lat: 40.609989759006396,
//   lng: 14.982302011564325,
//   image: '/media/default.png'
// },

export let points: PointOfInterest[] = [
  {
    id: 1,
    name: 'Generazoni di idee',
    description: 'Associazione dove si fanno tante cose belle e luogo di nascita della MAP-Pina.',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.609989759006396,
    lng: 14.982302011564325,
    image: '/media/default.png'
  },
]
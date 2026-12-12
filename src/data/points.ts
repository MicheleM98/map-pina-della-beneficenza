
export interface PointOfInterest {
  id: number
  name: string
  description: string
  category: string
  lat: number
  lng: number
  image?: string
}

export let points: PointOfInterest[] = [
  {
    id: 1,
    name: 'Punto 1',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.609989759006396,
    lng: 14.982302011564325,
    image: '/media/default.png'
  },
  {
    id: 2,
    name: 'Punto 2',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.612850,
    lng: 14.970120,
    image: '/media/default.png'
  },
  
  {
    id: 3,
    name: 'Punto 3',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'ASSISTENZA SOCIALE E INCLUSIONE',
    lat: 40.616200,
    lng: 14.968500,
    image: '/media/default.png'
  },

  {
    id: 4,
    name: 'Punto 4',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'COOPERAZIONE SOCIALE E SERVIZI ALLA PERSONA',
    lat: 40.618100,
    lng: 14.974200,
    image: '/media/default.png'
  },
  
  {
    id: 5,
    name: 'Punto 5',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'CULTURA, ARTE, MUSICA E SPETTACOLO',
    lat: 40.620300,
    lng: 14.979100,
    image: '/media/default.png'
  },
  
  {
    id: 6,
    name: 'Punto 6',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'DIRITTI, CITTADINANZA E RAPPRESENTANZA',
    lat: 40.610800,
    lng: 14.977300,
    image: '/media/default.png'
  },
  
  {
    id: 7,
    name: 'Punto 7',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'ISTRUZIONE, FORMAZIONE E RICERCA',
    lat: 40.607900,
    lng: 14.973800,
    image: '/media/default.png'
  },
  
  {
    id: 8,
    name: 'Punto 8',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'RELIGIONE E COMUNITÀ',
    lat: 40.615500,
    lng: 14.981000,
    image: '/media/default.png'
  },
  
  {
    id: 9,
    name: 'Punto 9',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'SALUTE, SOCCORSO E PREVENZIONE',
    lat: 40.622000,
    lng: 14.968900,
    image: '/media/default.png'
  },
  
  {
    id: 10,
    name: 'Punto 10',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'TURISMO, TERRITORIO E PROMOZIONE LOCALE',
    lat: 40.608900,
    lng: 14.984000,
    image: '/media/default.png'
  },
  
  {
    id: 11,
    name: 'Punto 11',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'VOLONTARIATO, PROTEZIONE CIVILE E SOLIDARIETÀ',
    lat: 40.617800,
    lng: 14.962500,
    image: '/media/default.png'
  },
]
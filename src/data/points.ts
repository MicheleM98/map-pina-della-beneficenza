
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
    name: 'Generazoni Di Idee',
    description: 'Associazione dove si fanno tante cose belle e luogo di nascita della MAP-Pina.',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.609989759006396,
    lng: 14.982302011564325,
    image: '/media/GDI.jpeg'
  },

  {
    id: 2,
    name: 'AMES',
    description: '',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.61240451871082,
    lng: 14.989386240552893,
    image: '/media/Ames.jpeg'
  },
  
  {
    id: 3,
    name: 'EMPA',
    description: '',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.6111618558606,
    lng: 14.985410911717166,
    image: '/media/Empa.jpeg'
  },
  
  {
    id: 4,
    name: 'FRATRES',
    description: '',
    category: 'SALUTE, SOCCORSO E PREVENZIONE',
    lat: 40.611960198382654,
    lng: 14.983326698225648,
    image: '/media/Fratres.jpeg'
  },
  
  {
    id: 5,
    name: 'Arci Levante',
    description: '',
    category: 'AGGREGAZIONE, COMUNITÀ E ATTIVITÀ RICREATIVE',
    lat: 40.60717036656473,
    lng: 14.989284342404675,
    image: '/media/Levante.jpeg'
  },

  {
    id: 6,
    name: 'Arcobaleno Marco Iagulli',
    description: '',
    category: 'ASSISTENZA SOCIALE E INCLUSIONE',
    lat: 40.60693736718808,
    lng: 14.982779840552785,
    image: '/media/Arcobaleno.jpeg'
  },

  {
    id: 7,
    name: 'Nativi Lettori',
    description: '',
    category: 'CULTURA, ARTE, MUSICA E SPETTACOLO',
    lat: 40.60671289430841,
    lng: 14.983127425209293,
    image: '/media/NativiLettori.jpeg'
  },

  {
    id: 8,
    name: 'Batti La Ciotola APS ETS',
    description: '',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.61193853047033,
    lng: 14.983783511717153,
    image: '/media/BattiLaCiotola.jpg'
  },

  {
    id: 9,
    name: 'Batti La Ciotola APS ETS',
    description: '',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.60664386023053,
    lng: 14.990766796373922,
    image: '/media/BattiLaCiotola.jpg'
  },
  
  {
    id: 10,
    name: 'Batti La Ciotola APS ETS',
    description: '',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.60343733947716,
    lng: 15.001715955896536,
    image: '/media/BattiLaCiotola.jpg'
  },
  
  {
    id: 11,
    name: 'Batti La Ciotola APS ETS',
    description: '',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.60870873716334,
    lng: 14.987046913568568,
    image: '/media/BattiLaCiotola.jpg'
  },
  
  {
    id: 12,
    name: "Batti La Ciotola APS ETS",
    description: '',
    category: 'AMBIENTE E TUTELA DEGLI ANIMALI',
    lat: 40.600472892400596,
    lng: 14.980184184732323,
    image: '/media/BattiLaCiotola.jpg'
  },

  {
    id: 13,
    name: "Scool APS",
    description: '',
    category: 'ISTRUZIONE, FORMAZIONE E RICERCA',
    lat: 40.61706425195501,
    lng: 14.975964155897326,
    image: '/media/ScoolAPS.png'
  },
]
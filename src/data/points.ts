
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
    name: 'Generazione di idee',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'Associazione',
    lat: 40.609989759006396,
    lng:  14.982302011564325,
    image: '/media/gdi.png'
  },
  {
    id: 2,
    name: 'Punto 2',
    description: 'Associazione dove si fanno tante cose belle.',
    category: 'Monumento',
    lat: 40.61480571003968, 
    lng:  14.973332885187867,
    image: '/media/gdi.png'
  },
]

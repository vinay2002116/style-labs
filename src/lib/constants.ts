export const PRODUCT_TYPES = [
  {
    id: 'tshirt',
    name: 'Classic T-Shirt',
    image: '/assets/tshirt-mockup.png',
    printableArea: { top: '20%', left: '30%', width: '40%', height: '50%' }
  },
  {
    id: 'hoodie',
    name: 'Pullover Hoodie',
    image: '/assets/hoodie-mockup.png',
    printableArea: { top: '25%', left: '32%', width: '36%', height: '40%' }
  },
  {
    id: 'pants',
    name: 'Track Pants',
    image: '/assets/pants-mockup.png',
    printableArea: { top: '15%', left: '55%', width: '20%', height: '60%' }
  }
];

export const BASE_COLORS = [
  { name: 'White', value: '#ffffff', class: 'bg-white' },
  { name: 'Black', value: '#1a1a1a', class: 'bg-zinc-900' },
  { name: 'Heather Grey', value: '#d1d5db', class: 'bg-gray-300' },
  { name: 'Navy', value: '#1e3a8a', class: 'bg-blue-900' },
  { name: 'Red', value: '#dc2626', class: 'bg-red-600' },
  { name: 'Forest Green', value: '#14532d', class: 'bg-green-900' },
];

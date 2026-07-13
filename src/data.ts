export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=60&w=1200&auto=format&fit=crop",
  about1: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=60&w=800&auto=format&fit=crop",
  about2: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=60&w=800&auto=format&fit=crop",
  about3: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=60&w=800&auto=format&fit=crop",
  experience: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=60&w=800&auto=format&fit=crop",
  ingredients: {
    tomato: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=60&w=800&auto=format&fit=crop",
    cheese: "https://images.unsplash.com/photo-1631379578027-11441c52b0b1?q=60&w=800&auto=format&fit=crop",
    dough: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=60&w=800&auto=format&fit=crop",
    basil: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=60&w=800&auto=format&fit=crop"
  },
  locations: {
    berlin: "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=60&w=800&auto=format&fit=crop",
    london: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=60&w=800&auto=format&fit=crop",
    newYork: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=60&w=800&auto=format&fit=crop",
    sydney: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=60&w=800&auto=format&fit=crop",
    tokyo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=60&w=800&auto=format&fit=crop"
  },
  cta: "https://images.unsplash.com/photo-1593504049359-74330189a345?q=60&w=800&auto=format&fit=crop",
  gallery: [
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=60&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=60&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=60&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=60&w=800&auto=format&fit=crop"
  ],
  chef: "https://images.pexels.com/photos/28997696/pexels-photo-28997696.jpeg?auto=compress&cs=tinysrgb&w=800",
  storyHero: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=60&w=800&auto=format&fit=crop",
  extra1: "https://images.pexels.com/photos/6493570/pexels-photo-6493570.jpeg?auto=compress&cs=tinysrgb&w=800",
  extra2: "https://images.pexels.com/photos/35068371/pexels-photo-35068371.jpeg?auto=compress&cs=tinysrgb&w=800"
};

export const TOPPINGS = [
  { id: 'pepperoni', name: 'Pepperoni', price: 2.5 },
  { id: 'mushrooms', name: 'Mushrooms', price: 1.5 },
  { id: 'onions', name: 'Onions', price: 1.0 },
  { id: 'sausage', name: 'Italian Sausage', price: 3.0 },
  { id: 'bacon', name: 'Bacon', price: 2.5 },
  { id: 'extra_cheese', name: 'Extra Cheese', price: 2.0 },
  { id: 'black_olives', name: 'Black Olives', price: 1.5 },
  { id: 'green_peppers', name: 'Green Peppers', price: 1.5 },
  { id: 'prosciutto', name: 'Prosciutto', price: 3.5 },
  { id: 'arugula', name: 'Fresh Arugula', price: 1.5 },
  { id: 'truffle_oil', name: 'Truffle Oil', price: 2.5 },
  { id: 'artichokes', name: 'Artichoke Hearts', price: 2.0 },
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Margherita Classico",
    description: "San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil.",
    price: 14.0,
    image: IMAGES.about1
  },
  {
    id: 2,
    name: "Diavola",
    description: "Spicy salami, fresh mozzarella, tomato sauce, chili flakes.",
    price: 16.5,
    image: IMAGES.about2
  },
  {
    id: 3,
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, fontina, parmigiano reggiano (no tomato sauce).",
    price: 18.0,
    image: IMAGES.about3
  },
  {
    id: 4,
    name: "Tartufo e Funghi",
    description: "Wild mushrooms, truffle cream base, mozzarella, fresh thyme.",
    price: 19.5,
    image: IMAGES.experience
  }
];

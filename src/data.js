import greekSalad from '../src/assets/greek-salad.jpg'
import bruschetta from '../src/assets/bruschetta.jpg'
import grilledFish from '../src/assets/fish.jpg'
import pasta from '../src/assets/primavera_pasta.jpg'
import lemonDessert from '../src/assets/lemon.jpg'
import baklava from '../src/assets/baklava.jpg'

import {
  IconLeaf,
  IconUsersGroup,
  IconChefHat,
} from '@tabler/icons-react'


export const menuItems = [
  {
    id: 1,
    name: 'Greek salad',
    price: '$12.99',
    description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: greekSalad,
    category: 'starters',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: bruschetta,
    category: 'starters',
  },
  {
    id: 3,
    name: 'Grilled Fish',
    price: '$20.00',
    description: 'Freshly caught Mediterranean sea bass, grilled to perfection with lemon, herbs, and olive oil.',
    image: grilledFish,
    category: 'mains',
  },
  {
    id: 4,
    name: 'Pasta Primavera',
    price: '$16.50',
    description: 'Handmade pasta tossed with seasonal vegetables, fresh herbs, and a light lemon-butter sauce.',
    image: pasta,
    category: 'mains',
  },
  {
    id: 5,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    image: lemonDessert,
    category: 'desserts',
  },
  {
    id: 6,
    name: 'Baklava',
    price: '$6.50',
    description: 'Traditional flaky pastry filled with chopped nuts and sweetened with honey syrup, a Mediterranean classic.',
    image: baklava,
    category: 'desserts',
  },
]


export const specialsData = [
  {
    id: 1,
    name: 'Greek salad',
    price: '$12.99',
    description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    image: greekSalad,
    category: 'starters',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    image: bruschetta,
    category: 'starters',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
    image: lemonDessert,
    category: 'desserts',
  },
]


export const testimonials = [
  {
    id: 1,
    name: 'Maria G.',
    rating: 5,
    review: 'Absolutely wonderful experience! The Greek salad was fresh and delicious. The service was impeccable and the atmosphere is warm and inviting.',
    avatar: 'M',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    review: 'Best Mediterranean food in Chicago. The lemon dessert is a must-try. Highly recommend this restaurant to anyone visiting the area.',
    avatar: 'J',
  },
  {
    id: 3,
    name: 'Sofia P.',
    rating: 4,
    review: 'Great food and friendly staff. The bruschetta was amazing. Will definitely come back again. A gem in the heart of the city!',
    avatar: 'S',
  },
  {
    id: 4,
    name: 'David L.',
    rating: 5,
    review: 'A truly memorable dining experience. The portions are generous and the flavors are authentic. Little Lemon never disappoints.',
    avatar: 'D',
  },
]


export const aboutValues = [
  {
    title: 'Fresh Ingredients',
    description:
      'We source locally grown, seasonal ingredients to ensure every dish bursts with natural flavor and goodness.',
    icon: IconLeaf,
  },
  {
    title: 'Family Spirit',
    description:
      'Rooted in family traditions, we treat every guest like a member of our extended family with warmth and care.',
    icon: IconUsersGroup,
  },
  {
    title: 'Culinary Excellence',
    description:
      'Our chefs blend authentic Mediterranean techniques with modern creativity to deliver unforgettable dining experiences.',
    icon: IconChefHat,
  },
]
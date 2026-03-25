export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: 'men' | 'women' | 'kids';
  subcategory: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  brand: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Cotton Oversized Tee',
    price: 49.99,
    originalPrice: 69.99,
    description: 'Crafted from 100% organic cotton, this oversized tee offers the perfect blend of comfort and style. Features a relaxed fit with dropped shoulders and a soft, breathable fabric that feels luxurious against the skin.',
    category: 'men',
    subcategory: 'T-Shirts',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'White', hex: '#ffffff' },
      { name: 'Sage', hex: '#9CAF88' },
    ],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.8,
    reviews: 234,
    inStock: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Tailored Wool Blend Coat',
    price: 299.99,
    description: 'An impeccably tailored coat in a premium wool blend. Features a clean silhouette, notched lapels, and a double-breasted closure. Perfect for elevating any winter outfit.',
    category: 'women',
    subcategory: 'Coats',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel', hex: '#C4A77D' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Grey', hex: '#808080' },
    ],
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
      'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.9,
    reviews: 156,
    inStock: true,
    isTrending: true,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Slim Fit Denim Jeans',
    price: 89.99,
    description: 'Classic slim-fit jeans crafted from premium stretch denim. Features a comfortable mid-rise waist and a modern tapered leg that flatters any body type.',
    category: 'men',
    subcategory: 'Jeans',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: [
      { name: 'Indigo', hex: '#3F5D9A' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Light Wash', hex: '#A5C4D4' },
    ],
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80',
      'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.6,
    reviews: 412,
    inStock: true,
    isTrending: true,
  },
  {
    id: '4',
    name: 'Silk Blend Midi Dress',
    price: 179.99,
    originalPrice: 229.99,
    description: 'Elegant midi dress in a luxurious silk blend. Features a flattering A-line silhouette, delicate pleating, and a subtle sheen that catches the light beautifully.',
    category: 'women',
    subcategory: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne', hex: '#F7E7CE' },
      { name: 'Navy', hex: '#1F3A5F' },
      { name: 'Blush', hex: '#DE6FA1' },
    ],
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
      'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=800&q=80',
      'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.7,
    reviews: 89,
    inStock: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Kids Organic Cotton Hoodie',
    price: 45.99,
    description: 'Super soft organic cotton hoodie designed for active kids. Features a cozy kangaroo pocket, adjustable hood, and durable construction that withstands endless play.',
    category: 'kids',
    subcategory: 'Hoodies',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    colors: [
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Coral', hex: '#FF7F7F' },
      { name: 'Mint', hex: '#98FF98' },
    ],
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&q=80',
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.9,
    reviews: 178,
    inStock: true,
    isFeatured: true,
  },
  {
    id: '6',
    name: 'Cashmere Blend Sweater',
    price: 159.99,
    description: 'Exceptionally soft cashmere blend sweater with a relaxed fit. Features ribbed cuffs and hem, and a classic crew neckline that pairs perfectly with any outfit.',
    category: 'women',
    subcategory: 'Sweaters',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#D9CFC1' },
      { name: 'Dusty Rose', hex: '#DCAE96' },
      { name: 'Forest', hex: '#228B22' },
    ],
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
      'https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.8,
    reviews: 203,
    inStock: true,
    isTrending: true,
  },
  {
    id: '7',
    name: 'Technical Running Shorts',
    price: 65.99,
    description: 'High-performance running shorts with moisture-wicking technology. Features a built-in brief, reflective details for visibility, and a zippered back pocket for essentials.',
    category: 'men',
    subcategory: 'Shorts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Navy', hex: '#1F3A5F' },
      { name: 'Grey', hex: '#808080' },
    ],
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.5,
    reviews: 321,
    inStock: true,
  },
  {
    id: '8',
    name: 'High-Waisted Yoga Leggings',
    price: 79.99,
    description: 'Ultra-comfortable high-waisted leggings perfect for yoga, pilates, or everyday wear. Features four-way stretch fabric, a hidden waistband pocket, and flatlock seams.',
    category: 'women',
    subcategory: 'Activewear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Burgundy', hex: '#800020' },
      { name: 'Olive', hex: '#808000' },
    ],
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80',
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.7,
    reviews: 567,
    inStock: true,
    isTrending: true,
  },
  {
    id: '9',
    name: 'Kids Printed T-Shirt Set',
    price: 34.99,
    description: 'Fun and colorful t-shirt set featuring playful prints. Made from soft, breathable cotton that keeps kids comfortable all day. Machine washable for easy care.',
    category: 'kids',
    subcategory: 'T-Shirts',
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    colors: [
      { name: 'Multi', hex: '#FF6B6B' },
      { name: 'Blue Set', hex: '#4ECDC4' },
      { name: 'Earth Tones', hex: '#A8B5A0' },
    ],
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
      'https://images.unsplash.com/photo-1503944168849-8bf86875bbd8?w=800&q=80',
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.6,
    reviews: 145,
    inStock: true,
    isNew: true,
  },
  {
    id: '10',
    name: 'Linen Blazer',
    price: 189.99,
    description: 'Refined linen blazer perfect for summer occasions. Features a relaxed fit, patch pockets, and natural texture that adds sophisticated ease to any outfit.',
    category: 'men',
    subcategory: 'Blazers',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sand', hex: '#C2B280' },
      { name: 'Navy', hex: '#1F3A5F' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.8,
    reviews: 98,
    inStock: true,
    isFeatured: true,
  },
  {
    id: '11',
    name: 'Pleated Wide-Leg Trousers',
    price: 129.99,
    description: 'Elegant wide-leg trousers with a high waist and flattering pleats. Crafted from flowing fabric that drapes beautifully and moves with you.',
    category: 'women',
    subcategory: 'Trousers',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Cream', hex: '#FFFDD0' },
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Terracotta', hex: '#E2725B' },
    ],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.6,
    reviews: 187,
    inStock: true,
    isNew: true,
  },
  {
    id: '12',
    name: 'Kids Denim Jacket',
    price: 59.99,
    description: 'Classic denim jacket scaled down for kids. Features adjustable button cuffs, chest pockets, and durable construction that holds up to active play.',
    category: 'kids',
    subcategory: 'Jackets',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y', '12-13Y'],
    colors: [
      { name: 'Light Wash', hex: '#A5C4D4' },
      { name: 'Medium Wash', hex: '#6B8BB8' },
      { name: 'Dark Wash', hex: '#1F3A5F' },
    ],
    images: [
      'https://images.unsplash.com/photo-1503944168849-8bf86875bbd8?w=800&q=80',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80',
      'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80',
    ],
    brand: 'Gen Fashion',
    rating: 4.7,
    reviews: 112,
    inStock: true,
    isTrending: true,
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    userName: 'Sarah M.',
    rating: 5,
    comment: 'Absolutely love the quality! The fabric is so soft and the fit is perfect. Will definitely be ordering more.',
    date: '2024-01-15',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    id: '2',
    userName: 'James L.',
    rating: 5,
    comment: 'Best purchase Ive made in a while. The attention to detail is impressive and shipping was fast.',
    date: '2024-01-10',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    id: '3',
    userName: 'Emma K.',
    rating: 4,
    comment: 'Great quality and beautiful design. Runs slightly large, so I recommend sizing down.',
    date: '2024-01-08',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    id: '4',
    userName: 'Michael R.',
    rating: 5,
    comment: 'Exceptional customer service and the product exceeded my expectations. Highly recommend!',
    date: '2024-01-05',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
  },
];

export const brands = ['Gen Fashion'];

export const categories = [
  { name: 'Men', slug: 'men', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80' },
  { name: 'Women', slug: 'women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80' },
  { name: 'Kids', slug: 'kids', image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80' },
];

export const subcategories = {
  men: ['T-Shirts', 'Jeans', 'Shorts', 'Blazers', 'Hoodies', 'Jackets'],
  women: ['Dresses', 'Coats', 'Sweaters', 'Trousers', 'Activewear', 'Blouses'],
  kids: ['T-Shirts', 'Hoodies', 'Jackets', 'Pants', 'Dresses', 'Sets'],
};

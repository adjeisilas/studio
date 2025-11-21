export type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  description: string;
  imageId: string;
  farmerId: string;
  farmerName: string;
};

export type Category = {
  id: string;
  name: string;
  imageId: string;
};

export type Farmer = {
  id: string;
  name: string;
  farmName: string;
  location: string;
  avatarId: string;
};

export type Testimonial = {
    id: string;
    name: string;
    role: string;
    quote: string;
    imageId: string;
};

export const farmers: Farmer[] = [
  { id: 'farmer-1', name: 'John Doe', farmName: 'Green Valley Farms', location: 'Sonoma, CA', avatarId: 'farmer-avatar-1' },
  { id: 'farmer-2', name: 'Jane Smith', farmName: 'Sunrise Organics', location: 'Napa, CA', avatarId: 'farmer-avatar-2' },
];

export const categories: Category[] = [
  { id: 'cat-1', name: 'Vegetables', imageId: 'category-vegetables' },
  { id: 'cat-2', name: 'Fruits', imageId: 'category-fruits' },
  { id: 'cat-3', name: 'Dairy', imageId: 'category-dairy' },
  { id: 'cat-4', name: 'Meats', imageId: 'category-meats' },
  { id: 'cat-5', name: 'Bakery', imageId: 'category-bakery' },
  { id: 'cat-6', name: 'Honey', imageId: 'category-honey' },
];

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Organic Heirloom Tomatoes',
    price: 4.99,
    quantity: 100,
    category: 'Vegetables',
    description: 'Freshly picked, juicy heirloom tomatoes with a rich, sweet flavor. Perfect for salads and sauces.',
    imageId: 'product-tomatoes',
    farmerId: 'farmer-1',
    farmerName: 'Green Valley Farms',
  },
  {
    id: 'prod-2',
    name: 'Crisp Gala Apples',
    price: 3.50,
    quantity: 250,
    category: 'Fruits',
    description: 'Sweet and crispy Gala apples, ideal for snacking or baking into a delicious pie.',
    imageId: 'product-apples',
    farmerId: 'farmer-1',
    farmerName: 'Green Valley Farms',
  },
  {
    id: 'prod-3',
    name: 'Farm Fresh Eggs',
    price: 6.00,
    quantity: 50,
    category: 'Dairy',
    description: 'A dozen large, brown, free-range eggs with vibrant orange yolks.',
    imageId: 'product-eggs',
    farmerId: 'farmer-2',
    farmerName: 'Sunrise Organics',
  },
  {
    id: 'prod-4',
    name: 'Artisanal Sourdough Bread',
    price: 7.50,
    quantity: 30,
    category: 'Bakery',
    description: 'A rustic loaf of sourdough bread with a chewy crust and a soft, airy interior.',
    imageId: 'product-bread',
    farmerId: 'farmer-2',
    farmerName: 'Sunrise Organics',
  },
    {
    id: 'prod-5',
    name: 'Local Wildflower Honey',
    price: 12.00,
    quantity: 80,
    category: 'Honey',
    description: 'Pure, raw honey from local wildflowers. A sweet and healthy addition to any pantry.',
    imageId: 'product-honey',
    farmerId: 'farmer-1',
    farmerName: 'Green Valley Farms',
  },
  {
    id: 'prod-6',
    name: 'Grass-Fed Ground Beef',
    price: 9.99,
    quantity: 40,
    category: 'Meats',
    description: '1lb of premium, lean ground beef from grass-fed cattle. No hormones or antibiotics.',
    imageId: 'product-beef',
    farmerId: 'farmer-2',
    farmerName: 'Sunrise Organics',
  },
  {
    id: 'prod-7',
    name: 'Fresh Strawberries',
    price: 5.50,
    quantity: 120,
    category: 'Fruits',
    description: 'Sweet, juicy strawberries picked at the peak of ripeness. Perfect for desserts or on their own.',
    imageId: 'product-strawberries',
    farmerId: 'farmer-1',
    farmerName: 'Green Valley Farms',
  },
  {
    id: 'prod-8',
    name: 'Organic Kale Bunch',
    price: 2.99,
    quantity: 150,
    category: 'Vegetables',
    description: 'A large bunch of fresh, organic kale. Great for salads, smoothies, or making kale chips.',
    imageId: 'product-kale',
    farmerId: 'farmer-2',
    farmerName: 'Sunrise Organics',
  },
];

export const testimonials: Testimonial[] = [
    {
        id: 'test-1',
        name: 'Sarah L.',
        role: 'Happy Customer',
        quote: 'The quality of the produce from AgriConnect is unmatched. I love knowing exactly where my food comes from and supporting local farmers. The tomatoes were the best I\'ve ever had!',
        imageId: 'testimonial-1',
    },
    {
        id: 'test-2',
        name: 'Mark B.',
        role: 'Farmer',
        quote: 'AgriConnect has transformed my business. It\'s so easy to list my products and connect with a wider customer base. My sales have increased by 40% since I joined!',
        imageId: 'testimonial-2',
    },
    {
        id: 'test-3',
        name: 'Emily C.',
        role: 'Enthusiastic Cook',
        quote: 'As someone who loves to cook, having access to such fresh, high-quality ingredients is a dream. The AI assistant even gave me a great recipe idea for the kale I bought!',
        imageId: 'testimonial-3',
    },
];

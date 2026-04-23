import { SimpleDB } from './src/lib/simpleDb.ts';

const Product = new SimpleDB('products');

const products = [
  {
    name: "Classic White Shell",
    slug: "classic-white-shell",
    description: "Our signature heavyweight cotton T-shirt in crisp white. Designed for a sharp, structured look that lasts.",
    price: 35,
    discount: 0,
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    stock: 100,
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "Midnight Black Oversized",
    slug: "midnight-black-oversized",
    description: "Ultra-relaxed fit with dropped shoulders. Crafted from premium 300GSM cotton for that perfect drape.",
    price: 45,
    discount: 10,
    images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    category: "Oversized",
    stock: 50,
    isFeatured: true,
    rating: 4.9
  },
  {
    name: "Heather Gray Essential",
    slug: "heather-gray-essential",
    description: "Versatile and comfortable. The perfect base layer or standalone piece for any modern wardrobe.",
    price: 35,
    discount: 5,
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    stock: 80,
    isFeatured: true,
    rating: 4.7
  },
  {
    name: "Printed Logo Shell",
    slug: "printed-logo-shell",
    description: "Featuring our signature 'T-SHELLS' minimal logo. High-density screen print on premium cotton.",
    price: 40,
    discount: 0,
    images: ["https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=1000&auto=format&fit=crop"],
    sizes: ["S", "M", "L", "XL"],
    category: "Printed",
    stock: 60,
    isFeatured: true,
    rating: 4.6
  }
];

async function seed() {
  try {
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    await Product.insertMany(products);
    console.log('Seeded products successfully');
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();

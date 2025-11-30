require('dotenv').config();
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
  { name: 'Classic White T-Shirt', description: 'Soft cotton tee — everyday essential.', price: 399, image: 'https://picsum.photos/seed/tshirt1/600/600', category: 'Men', sizes: ['S','M','L','XL'], stock: 120 },
  { name: 'Blue Denim Jeans', description: 'Slim-fit denim with stretch.', price: 1299, image: 'https://picsum.photos/seed/jeans1/600/600', category: 'Men', sizes: ['S','M','L','XL'], stock: 80 },
  { name: 'Black Hoodie', description: 'Cozy hoodie with kangaroo pocket.', price: 899, image: 'https://picsum.photos/seed/hoodie1/600/600', category: 'Men', sizes: ['M','L','XL'], stock: 60 },
  { name: 'Floral Summer Dress', description: 'Lightweight dress for sunny days.', price: 1499, image: 'https://picsum.photos/seed/dress1/600/600', category: 'Women', sizes: ['S','M','L'], stock: 50 },
  { name: 'Black Leather Jacket', description: 'Stylish faux-leather jacket.', price: 3999, image: 'https://picsum.photos/seed/jacket1/600/600', category: 'Women', sizes: ['M','L'], stock: 20 },
  { name: 'Red Polo Shirt', description: 'Smart-casual polo with ribbed collar.', price: 699, image: 'https://picsum.photos/seed/polo1/600/600', category: 'Men', sizes: ['S','M','L','XL'], stock: 90 },
  { name: 'Kids Cartoon Tee', description: 'Fun printed tee for kids.', price: 299, image: 'https://picsum.photos/seed/kidst1/600/600', category: 'Kids', sizes: ['S','M'], stock: 70 },
  { name: "Women's Skinny Jeans", description: 'High-rise skinny jeans.', price: 1399, image: 'https://picsum.photos/seed/jeans2/600/600', category: 'Women', sizes: ['S','M','L'], stock: 65 },
  { name: 'Striped Long Sleeve', description: 'Breton striped long-sleeve tee.', price: 499, image: 'https://picsum.photos/seed/striped1/600/600', category: 'Men', sizes: ['S','M','L'], stock: 100 },
  { name: 'Athletic Shorts', description: 'Quick-dry gym shorts.', price: 499, image: 'https://picsum.photos/seed/shorts1/600/600', category: 'Men', sizes: ['M','L','XL'], stock: 130 },
  { name: 'Pleated Skirt', description: 'Flowy pleated midi skirt.', price: 1199, image: 'https://picsum.photos/seed/skirt1/600/600', category: 'Women', sizes: ['S','M','L'], stock: 45 },
  { name: 'Denim Jacket', description: 'Classic denim jacket with buttons.', price: 2299, image: 'https://picsum.photos/seed/denim1/600/600', category: 'Men', sizes: ['M','L','XL'], stock: 35 },
  { name: 'Kids Denim Overalls', description: 'Durable overalls for active kids.', price: 899, image: 'https://picsum.photos/seed/kidsover1/600/600', category: 'Kids', sizes: ['S','M'], stock: 40 },
  { name: 'Summer Sandals', description: 'Comfortable slip-on sandals.', price: 799, image: 'https://picsum.photos/seed/sandal1/600/600', category: 'Women', sizes: ['S','M','L'], stock: 70 },
  { name: 'Crewneck Sweater', description: 'Warm knitted crewneck sweater.', price: 1599, image: 'https://picsum.photos/seed/sweater1/600/600', category: 'Men', sizes: ['M','L','XL'], stock: 55 },
  { name: 'Black Leggings', description: 'High-stretch leggings for workouts.', price: 699, image: 'https://picsum.photos/seed/leggings1/600/600', category: 'Women', sizes: ['S','M','L'], stock: 120 },
  { name: 'Graphic Hoodie (Women)', description: 'Printed relaxed-fit hoodie.', price: 999, image: 'https://picsum.photos/seed/hoodie2/600/600', category: 'Women', sizes: ['S','M','L'], stock: 40 },
  { name: 'Cargo Pants', description: 'Utility cargo pants with pockets.', price: 1399, image: 'https://picsum.photos/seed/cargo1/600/600', category: 'Men', sizes: ['M','L','XL'], stock: 75 },
  { name: 'Kids Hoodie', description: 'Soft and warm hoodie for children.', price: 499, image: 'https://picsum.photos/seed/kidshoodie/600/600', category: 'Kids', sizes: ['S','M'], stock: 65 },
  { name: 'Wrap Dress', description: 'Elegant wrap dress for special occasions.', price: 1899, image: 'https://picsum.photos/seed/wrap1/600/600', category: 'Women', sizes: ['S','M','L'], stock: 25 }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeded products:', products.length);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();

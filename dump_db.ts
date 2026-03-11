import Database from 'better-sqlite3';
const db = new Database('app.db');
const categories = db.prepare('SELECT * FROM categories').all();
const products = db.prepare('SELECT * FROM products').all();
console.log('Categories:', JSON.stringify(categories, null, 2));
console.log('Products:', JSON.stringify(products, null, 2));

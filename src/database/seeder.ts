import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { Category } from '../categories/entities/category.entity';
import { Product } from '../products/entities/product.entity';

async function run() {
  const ds = new DataSource({
    type: 'postgres',
    host: 'localhost', port: 5432, username: 'postgres', password: 'postgres', database: 'labs2',
    entities: [Category, Product], synchronize: true,
  });
  await ds.initialize();
  const catRepo = ds.getRepository(Category);
  const prodRepo = ds.getRepository(Product);
  await prodRepo.clear(); await catRepo.clear();

  const catsData = [
    { name: 'Electronics', description: 'Devices and gadgets', image: 'https://picsum.photos/seed/electronics/400/300' },
    { name: 'Clothing', description: 'Fashion and apparel', image: 'https://picsum.photos/seed/clothing/400/300' },
    { name: 'Books', description: 'Books and literature', image: 'https://picsum.photos/seed/books/400/300' },
    { name: 'Home', description: 'Home goods', image: 'https://picsum.photos/seed/home/400/300' },
  ];

  for (const c of catsData) {
    const cat = await catRepo.save(catRepo.create(c));
    for (let i = 0; i < 5; i++) {
      await prodRepo.save(prodRepo.create({
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
        image: `https://picsum.photos/seed/${cat.id}-${i}/400/300`,
        category_id: cat.id,
      }));
    }
  }
  console.log('Seeded Categories + Products!');
  await ds.destroy();
}
run();
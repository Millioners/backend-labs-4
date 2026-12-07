# Лабораторна робота №2
## Створення RestFull API за допомогою NestJS

**Виконав:** Фесенко Владислав Юрійович
**Група:** 6.1213-2пі
### Мета
Опанування основних концепцій та паттернів розробки вебдодатків на прикладі фреймворку NestJS.

### Технології
- NestJS + TypeScript
- TypeORM + PostgreSQL
- nestjs-paginate - пагінація
- class-validator - валідація
- @nestjs/swagger - документація OpenAPI
- Docker + Docker Compose
- @faker-js/faker - сидер для тестових даних

### Сутності
**Category** - id, name, description, image, created_at, updated_at
**Product** - id, name, description, price, image, category_id, created_at, updated_at

Зв'язок: `Category 1:N Product`

### Як запустити проєкт

```bash
npm install
docker compose up -d
npm run start:dev
npm run seed
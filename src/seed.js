const {
  User,
  Post,
  Author,
  Book,
  Student,
  Course,
  Enrollment,
  Order,
  Item,
} = require('./models');

async function seed() {
  await User.bulkCreate([
    { id: 1, name: 'Алексей', email: 'user1@example.test', isActive: true },
    { id: 2, name: 'Борис', email: 'user2@example.test', isActive: true },
    { id: 3, name: 'Вера', email: 'user3@example.test', isActive: false },
  ]);

  await Post.bulkCreate([
    { title: 'Пост 2024', publishedAt: new Date('2024-05-10T12:00:00.000Z'), authorId: 1, status: 'published', createdAt: new Date('2024-05-11T12:00:00.000Z'), updatedAt: new Date('2024-05-11T12:00:00.000Z') },
    { title: 'Пост 2023', publishedAt: new Date('2023-03-15T12:00:00.000Z'), authorId: 1, status: 'published', createdAt: new Date('2023-03-16T12:00:00.000Z'), updatedAt: new Date('2023-03-16T12:00:00.000Z') },
    { title: 'Черновик', publishedAt: new Date('2024-08-20T12:00:00.000Z'), authorId: 2, status: 'draft', createdAt: new Date('2024-08-21T12:00:00.000Z'), updatedAt: new Date('2024-08-21T12:00:00.000Z') },
  ]);

  await Author.bulkCreate([
    { id: 1, firstName: 'Анна', lastName: 'Иванова', country: 'Россия' },
    { id: 2, firstName: 'Борис', lastName: 'Петров', country: 'Россия' },
    { id: 3, firstName: 'Вера', lastName: 'Сидорова', country: 'Россия' },
  ]);
  await Book.bulkCreate([
    { title: 'Первая книга', year: 2020, genre: 'Роман', authorId: 1 },
    { title: 'Вторая книга', year: 2022, genre: 'Эссе', authorId: 2 },
  ]);

  await Student.bulkCreate([
    { id: 1, name: 'Дарья', group: 'Группа A' },
    { id: 2, name: 'Егор', group: 'Группа B' },
  ]);
  await Course.bulkCreate([
    { id: 1, title: 'Основы баз данных', credits: 3 },
    { id: 2, title: 'Анализ данных', credits: 5 },
    { id: 3, title: 'Алгоритмы', credits: 4 },
  ]);
  await Enrollment.bulkCreate([
    { studentId: 1, courseId: 1, grade: 4 },
    { studentId: 1, courseId: 2, grade: 5 },
    { studentId: 2, courseId: 1, grade: 3 },
  ]);

  await Order.bulkCreate([
    { id: 1, number: 'ORD-001', status: 'paid', createdAt: new Date('2024-01-10T10:00:00.000Z'), updatedAt: new Date('2024-01-10T10:00:00.000Z') },
    { id: 2, number: 'ORD-002', status: 'shipped', createdAt: new Date('2024-02-10T10:00:00.000Z'), updatedAt: new Date('2024-02-10T10:00:00.000Z') },
  ]);
  await Item.bulkCreate([
    { productName: 'Кабель', quantity: 1, price: 250, orderId: 1 },
    { productName: 'Клавиатура', quantity: 2, price: 1800, orderId: 1 },
    { productName: 'Мышь', quantity: 3, price: 900, orderId: 2 },
    { productName: 'Монитор', quantity: 1, price: 12000, orderId: 2 },
  ]);
}

module.exports = seed;

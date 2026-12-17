const { sequelize } = require('./models');
const seed = require('./seed');
const queries = require('./queries');

async function main() {
  await sequelize.sync({ force: true });
  await seed();

  const results = [
    ['1. Пользователи с недавними постами', await queries.getUsersWithRecentPosts()],
    ['2. Все авторы, в том числе без книг', await queries.getAllAuthorsIncludingEmpty()],
    ['3. Студенты с курсами больше 3 кредитов', await queries.getStudentsInAdvancedCourses()],
    ['4. Заказы с товарами в количестве больше 2', await queries.getOrdersWithBulkItems()],
    ['5. Активные пользователи с опубликованными постами', await queries.getActiveUsersWithPublishedPosts()],
  ];

  for (const [title, rows] of results) {
    console.log(`\n${title}`);
    console.log(JSON.stringify(rows, null, 2));
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sequelize.close();
  });

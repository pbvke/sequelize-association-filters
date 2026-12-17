const { Op } = require('sequelize');
const { User, Post, Author, Book, Student, Course, Order, Item } = require('./models');

async function getUsersWithRecentPosts() {
  // include.where filters posts; required keeps users with a match; order sorts users and their posts.
  return User.findAll({
    include: [{
      model: Post,
      as: 'posts',
      where: { publishedAt: { [Op.gt]: new Date('2023-01-01T00:00:00.000Z') } },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'publishedAt', 'DESC'],
    ],
  });
}

async function getAllAuthorsIncludingEmpty() {
  // No related where is needed; required:false keeps authors without books; order sorts authors by surname.
  return Author.findAll({
    include: [{ model: Book, as: 'books', required: false }],
    order: [['lastName', 'ASC']],
  });
}

async function getStudentsInAdvancedCourses() {
  // include.where filters courses; required keeps students with a matching course; order sorts both levels.
  return Student.findAll({
    include: [{
      model: Course,
      as: 'courses',
      where: { credits: { [Op.gt]: 3 } },
      required: true,
      through: { attributes: [] },
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Course, as: 'courses' }, 'title', 'ASC'],
    ],
  });
}

async function getOrdersWithBulkItems() {
  // include.where filters items; required keeps orders with a match; order sorts orders and matching items.
  return Order.findAll({
    include: [{
      model: Item,
      as: 'items',
      where: { quantity: { [Op.gt]: 2 } },
      required: true,
    }],
    order: [
      ['createdAt', 'DESC'],
      [{ model: Item, as: 'items' }, 'price', 'DESC'],
    ],
  });
}

async function getActiveUsersWithPublishedPosts() {
  // Top-level where filters users; include.where and required filter related posts; order sorts each level.
  return User.findAll({
    where: { isActive: true },
    include: [{
      model: Post,
      as: 'posts',
      where: { status: 'published' },
      required: true,
    }],
    order: [
      ['name', 'ASC'],
      [{ model: Post, as: 'posts' }, 'createdAt', 'DESC'],
    ],
  });
}

module.exports = {
  getUsersWithRecentPosts,
  getAllAuthorsIncludingEmpty,
  getStudentsInAdvancedCourses,
  getOrdersWithBulkItems,
  getActiveUsersWithPublishedPosts,
};

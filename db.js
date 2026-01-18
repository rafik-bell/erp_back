const { Sequelize } = require('sequelize');

// Connect to PostgreSQL
const db = new Sequelize('erp_db', 'odoodb', 'admin', {
  host: 'localhost',
  dialect: 'postgres',
  logging: false,
});

module.exports = db;

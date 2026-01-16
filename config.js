require('dotenv').config();

const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'train_routes',
    port: parseInt(process.env.DB_PORT) || 3306
  },
  server: {
    port: parseInt(process.env.SERVER_PORT) || 3001
  }
};

module.exports = config; 
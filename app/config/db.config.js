// app/config/db.config.js
import 'dotenv/config';

export default {
  HOST: process.env.MYSQLHOST,
  USER: process.env.MYSQLUSER,
  PASSWORD: process.env.MYSQLPASSWORD,
  DB: process.env.MYSQLDATABASE,
  PORT: process.env.MYSQLPORT, // <--- ESTO ES CRÍTICO
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};

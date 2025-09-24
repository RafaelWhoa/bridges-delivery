import express from 'express';
import homeRouter from './routes/home/home.js';
import sequelize from './config/db/db.js';
const app = express();
const port = 3000;


app.use(express.json());
app.use('/', homeRouter);

try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
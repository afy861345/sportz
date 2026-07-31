import express from 'express';
import dotenv from "dotenv";
import { matchRouter } from './routes/matches.js';

dotenv.config();
const PORT = Number(process.env.PORT || 8000);
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Hello from Express server!');
});
app.use('/matches',matchRouter)


app.listen(PORT,() => {

    console.log(`Server is running on http://localhost:${PORT}`)
});
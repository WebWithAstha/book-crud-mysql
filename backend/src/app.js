import express from "express";
const app = express();
import bookRoutes from './routes/books.routes.js'
import cors from 'cors';
import morgan from "morgan";

app.use(
    cors("*")
)

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/v1/books',bookRoutes);


export default app;


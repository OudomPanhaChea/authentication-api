// import dotenv from 'dotenv'
// dotenv.config();
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRouter from './routes/authRoutes.route.js'
import user from './routes/user.route.js'

const app = express();
const port = process.env.PORT;

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))
app.use(express.json())
app.use(cookieParser());

app.use('/auth', authRouter);
app.use('/auth', user);

app.listen(port, () => {
  console.log("Server is running on port: ", port)
});

app.get('/', (req, res) => res.send('API running 🚀'))

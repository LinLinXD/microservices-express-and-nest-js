import express from 'express'
import accountRouter from './routes/account.routes.js';
import cors from 'cors'

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    optionsSuccessStatus: 200,
}))    
app.use(express.json())
app.use('/v1', accountRouter)       


export default app
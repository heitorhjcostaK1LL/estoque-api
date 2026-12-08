import express, { json, urlencoded } from 'express';
const app = express();

import {loggerMiddleware, errorMiddleware} from '../middleware/index.js'
import routes from '../routes/index.js'

//Middleware to formatar o body para JSON 
app.use(json())
// Para formatar os dados do formulario (x-www-form-urlencoded)
app.use(urlencoded({extended: true}))

app.use('/api', routes) 

app.use(loggerMiddleware)

app.use(errorMiddleware)

export default app;
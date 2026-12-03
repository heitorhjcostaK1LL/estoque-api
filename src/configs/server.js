import express, { json, urlencoded } from 'express';
const app = express();

import {loggerMiddleware} from '../middleware/index.js'
import routes from '../routes/index.js'

app.use('/api', routes)
//Middleware to formatar o body para JSON 
app.use(json())
// Para formatar os dados do formulario (x-www-form-urlencoded)
app.use(urlencoded({extended: true}))

app.use(loggerMiddleware)

export default app;
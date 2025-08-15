import express from 'express';
import cors from 'cors';
import { connectt } from './db.js';
import { router_customers } from './endpoints/customers.js';
import { router_csv } from './endpoints/recibirCSVFront.js';

export const app = express()
app.use(cors())
app.use(express.json())

const connection= await connectt()
app.locals.connection = connection;

app.use("/customers",router_customers)
app.use("/frontCSV",router_csv)



app.listen(3000, ()=>{
    console.log('Servidor corriendo en http://localhost:3000')
});

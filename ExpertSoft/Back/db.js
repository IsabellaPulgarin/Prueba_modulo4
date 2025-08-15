import mysql2 from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config()

export async function connectt() {
    const connection = await mysql2.createConnection({
        user: process.env.user_Database,
        host: process.env.host,
        database: process.env.database,
        password: process.env.password,
        port: process.env.port,
    });
    console.log('conectado')

    return connection

}
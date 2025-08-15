import express from "express";
import multer from "multer";
import fs from "fs";
import csv from "csv-parser";

// Creo el router de express
export const router_csv = express.Router();
// Configuro multer para guardar archivos en la carpeta uploads
const upload = multer({ dest: "uploads/" }); // Carpeta temporal para CSV

// Endpoint para recibir el archivo CSV
router_csv.post("/", upload.single("file"), async (req, res) => {
    try {
        // Obtengo el nombre de la table y la ruta del archivo
        const { table } = req.body;
        const filePath = req.file?.path;

        // Si no hay archivo, mando error
        if (!filePath) {
            return res.status(400).json({ error: "No se ha subido ningun archivo CSV" });
        }

        // Leo el CSV y guardo los datos en un array
        const datos = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => datos.push(row))
            .on("end", async () => {
                // Recorro cada fila para validar e insertar
                for (let fila of datos) {
                    const columnas = Object.keys(fila);
                    const valores = Object.values(fila);
                    await req.app.locals.connection.query(
                        `INSERT INTO ${table} (${columnas.join(",")}) VALUES (${columnas
                            .map(() => "?")
                            .join(",")})`,
                        valores
                    );
                }

                // Borro el archivo temporal despues de procesar
                fs.unlinkSync(filePath);

                // Respondo que todo salio bien
                res.json({ mensaje: `CSV cargado en la table ${table}` });
            });
    } catch (error) {
        // Si hay error, lo muestro en consola y mando error al cliente
        console.error(error);
        res.status(500).json({ mensaje: "Error al subir CSV" });
    }
});

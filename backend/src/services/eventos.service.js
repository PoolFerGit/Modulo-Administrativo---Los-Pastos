import pool from '../config/db.js';


export async function registrarEvento(
    evento
) {

    const {
        tipo_evento,
        pagina,
        id_producto
    } = evento;


    const [resultado] =
        await pool.query(
            `INSERT INTO datos
            (
                tipo_evento,
                pagina,
                id_producto
            )
            VALUES (?, ?, ?)`,
            [
                tipo_evento,
                pagina,
                id_producto
            ]
        );


    return {
        id_dato:
            resultado.insertId
    };

}
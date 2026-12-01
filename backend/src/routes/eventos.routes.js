import {
    Router
} from 'express';

import {
    crearEvento
} from '../controllers/eventos.controller.js';


const router =
    Router();


router.post(
    '/',
    crearEvento
);


export default router;
import { Router } from "express";
import { methodHTTP as categoriaController } from "../controllers/categoria.controllers.js";
/* creamos el enrutador*/
const router = Router();

/* configuramos respuesta desde metodo http get*/
router.get("/", categoriaController.getCategorias)

/* hacemos disppnible a router en toda la app*/
export default router;




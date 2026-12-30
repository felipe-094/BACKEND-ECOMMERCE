import express from 'express'
import { 
    createProduct, 
    deleteProduct, 
    getAllProducts, 
    getProductById, 
    updateProduct 
} from '../controllers/productsControllers.js'
const router = express.Router() 

// Rutas publicas
router.get('/', getAllProducts)

router.get('/:id', getProductById) // Obtener producto por id

// Rutas protegidas (solo administradores pueden modificar productos)  
router.post('/', createProduct) // crear producto
router.put('/:id', updateProduct) // Actualizar un producto
router.delete('/:id', deleteProduct) // eliminar un producto

export default router
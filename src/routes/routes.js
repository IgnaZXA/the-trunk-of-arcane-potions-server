const express = require('express');
const router = express.Router();
const potionController = require('../controllers/potionController');


// ---- RESTful Potion Routes ---- //

// --------- GET --------- // 
router.get('/potions/get-all-potions', potionController.getAllPotions);
router.get('/potions/get-potion-by-name/:name', potionController.getPotionByName);


// --------- POST --------- //

// Crear una nueva poción
router.post('/potions/create-potion', potionController.createPotion);


// --------- PUT --------- //

// // Reemplazar una poción completa
// router.put('/potions/update-potion/:id', potionController.updatePotion);


// // --------- PATCH --------- //

// // Actualizar parcialmente una poción
// router.patch('/potions/patch-potion/:id', potionController.patchPotion);


// // --------- DELETE --------- //

// // Eliminar una poción
// router.delete('/potions/delete-potion/:id', potionController.deletePotion);

module.exports = router;
const express = require('express');
const router = express.Router();
const trainRouteController = require('../controllers/trainRouteController');

router.get('/', trainRouteController.getAllRoutes);
router.get('/:id', trainRouteController.getRouteById);
router.post('/', trainRouteController.createRoute);
router.put('/:id', trainRouteController.updateRoute);
router.delete('/:id', trainRouteController.deleteRoute);

module.exports = router;

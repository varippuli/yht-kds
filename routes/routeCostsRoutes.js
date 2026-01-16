const express = require('express');
const router = express.Router();
const trainRouteController = require('../controllers/trainRouteController');

router.get('/', trainRouteController.getRouteCosts);

module.exports = router;

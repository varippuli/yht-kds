const express = require('express');
const router = express.Router();
const trainRouteRoutes = require('./trainRouteRoutes');
const routeCostsRoutes = require('./routeCostsRoutes');
const hizliTrenRoutes = require('./hizliTrenRoutes');

router.use('/train-routes', trainRouteRoutes);
router.use('/route-costs', routeCostsRoutes);
router.use('/hizli-tren-tasarruf', hizliTrenRoutes);

module.exports = router;

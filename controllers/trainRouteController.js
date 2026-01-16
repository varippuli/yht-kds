const trainRouteModel = require('../models/trainRoute');
const CostCalculator = require('../utils/costCalculator');

const costCalculator = new CostCalculator();

const getAllRoutes = async (req, res) => {
    try {
        const routes = await trainRouteModel.getAllRoutes();
        res.json(routes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getRouteById = async (req, res) => {
    try {
        const { id } = req.params;
        const route = await trainRouteModel.getRouteById(id);
        
        if (!route) {
            return res.status(404).json({ error: 'Rota bulunamadı' });
        }
        
        res.json(route);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const createRoute = async (req, res) => {
    try {
        const routeData = req.body;
        
        if (!routeData.route_name || !routeData.distance_km || !routeData.current_duration_hours || 
            !routeData.fast_train_duration_hours || !routeData.time_saving_percentage) {
            return res.status(400).json({ error: 'Tüm alanlar zorunludur' });
        }

        const costDetails = costCalculator.calculateDetailedRouteCost(routeData.distance_km);
        const totalCost = costDetails.yearly_costs.total_yearly;
        const MAX_COST_LIMIT = 10000000;

        if (totalCost > MAX_COST_LIMIT) {
            return res.status(400).json({ 
                error: 'Rota maliyeti limiti aşıyor. Maksimum maliyet: ' + MAX_COST_LIMIT 
            });
        }

        const routeId = await trainRouteModel.createRoute(routeData);
        res.status(201).json({ id: routeId, message: 'Rota başarıyla oluşturuldu' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const routeData = req.body;

        const existingRoute = await trainRouteModel.getRouteById(id);
        if (!existingRoute) {
            return res.status(404).json({ error: 'Rota bulunamadı' });
        }

        const hasActiveBookings = await trainRouteModel.hasActiveBookings(id);
        if (hasActiveBookings) {
            return res.status(400).json({ 
                error: 'Aktif rezervasyonu olan rotalar güncellenemez' 
            });
        }

        const updated = await trainRouteModel.updateRoute(id, routeData);
        if (updated) {
            res.json({ message: 'Rota başarıyla güncellendi' });
        } else {
            res.status(500).json({ error: 'Rota güncellenemedi' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteRoute = async (req, res) => {
    try {
        const { id } = req.params;

        const existingRoute = await trainRouteModel.getRouteById(id);
        if (!existingRoute) {
            return res.status(404).json({ error: 'Rota bulunamadı' });
        }

        const hasActiveBookings = await trainRouteModel.hasActiveBookings(id);
        if (hasActiveBookings) {
            return res.status(400).json({ 
                error: 'Aktif rezervasyonu olan rotalar silinemez' 
            });
        }

        const deleted = await trainRouteModel.deleteRoute(id);
        if (deleted) {
            res.json({ message: 'Rota başarıyla silindi' });
        } else {
            res.status(500).json({ error: 'Rota silinemedi' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getRouteCosts = async (req, res) => {
    try {
        const costs = await trainRouteModel.getAllRouteCosts();
        res.json(costs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getHizliTrenTasarruf = async (req, res) => {
    try {
        const data = await trainRouteModel.getAllHizliTrenTasarruf();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllRoutes,
    getRouteById,
    createRoute,
    updateRoute,
    deleteRoute,
    getRouteCosts,
    getHizliTrenTasarruf
};

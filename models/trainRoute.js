const db = require('./database');

class TrainRoute {
    async getAllRoutes() {
        const sql = `
            SELECT 
                r.id,
                r.route_name,
                r.distance_km,
                r.current_duration_hours,
                r.fast_train_duration_hours,
                r.time_saving_percentage,
                c.maintenance_cost_yearly,
                c.electricity_cost_yearly,
                c.staff_cost_yearly,
                c.insurance_cost_yearly
            FROM train_routes r
            LEFT JOIN route_costs c ON r.id = c.route_id
        `;
        return await db.query(sql);
    }

    async getRouteById(id) {
        const sql = `
            SELECT r.*, c.* 
            FROM train_routes r 
            LEFT JOIN route_costs c ON r.id = c.route_id 
            WHERE r.id = ?
        `;
        const rows = await db.query(sql, [id]);
        return rows[0];
    }

    async createRoute(routeData) {
        const sql = `
            INSERT INTO train_routes (
                route_name, distance_km, current_duration_hours, 
                fast_train_duration_hours, time_saving_percentage
            ) VALUES (?, ?, ?, ?, ?)
        `;
        const result = await db.execute(sql, [
            routeData.route_name,
            routeData.distance_km,
            routeData.current_duration_hours,
            routeData.fast_train_duration_hours,
            routeData.time_saving_percentage
        ]);
        return result.insertId;
    }

    async updateRoute(id, routeData) {
        const sql = `
            UPDATE train_routes 
            SET route_name = ?, 
                distance_km = ?, 
                current_duration_hours = ?, 
                fast_train_duration_hours = ?, 
                time_saving_percentage = ?
            WHERE id = ?
        `;
        const result = await db.execute(sql, [
            routeData.route_name,
            routeData.distance_km,
            routeData.current_duration_hours,
            routeData.fast_train_duration_hours,
            routeData.time_saving_percentage,
            id
        ]);
        return result.affectedRows > 0;
    }

    async deleteRoute(id) {
        const sql = `DELETE FROM train_routes WHERE id = ?`;
        const result = await db.execute(sql, [id]);
        return result.affectedRows > 0;
    }

    async hasActiveBookings(routeId) {
        const sql = `SELECT COUNT(*) as count FROM bookings WHERE route_id = ? AND booking_date >= CURDATE()`;
        const rows = await db.query(sql, [routeId]);
        return rows[0].count > 0;
    }

    async calculateTotalCost(routeId) {
        const sql = `
            SELECT 
                COALESCE(SUM(maintenance_cost_yearly + electricity_cost_yearly + staff_cost_yearly + insurance_cost_yearly), 0) as total_cost
            FROM route_costs 
            WHERE route_id = ?
        `;
        const rows = await db.query(sql, [routeId]);
        return rows[0].total_cost;
    }

    async getAllRouteCosts() {
        const sql = `SELECT * FROM route_costs`;
        return await db.query(sql);
    }

    async getAllHizliTrenTasarruf() {
        const sql = `SELECT * FROM hizli_tren_tasarruf`;
        return await db.query(sql);
    }
}

module.exports = new TrainRoute(); 
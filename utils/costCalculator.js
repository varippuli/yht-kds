class CostCalculator {
    calculateDetailedRouteCost(distance_km, maintenance_factor = 1.5, estimated_passengers_daily = 1000) {
        const COST_PER_KM = 100;
        const BASE_MAINTENANCE_COST = 50000;
        const ELECTRICITY_COST_PER_KM = 25;
        const STAFF_COST_PER_KM = 15;
        const INSURANCE_RATE = 0.02;
        const INFLATION_RATE = 0.45;

        const infrastructure_cost = distance_km * COST_PER_KM;

        const yearly_maintenance = BASE_MAINTENANCE_COST * (distance_km / 100) * maintenance_factor;
        const yearly_electricity = ELECTRICITY_COST_PER_KM * distance_km * 365;
        const yearly_staff = STAFF_COST_PER_KM * distance_km * 365;
        const yearly_insurance = infrastructure_cost * INSURANCE_RATE;

        const yearly_passengers = estimated_passengers_daily * 365;

        const five_year_costs = [];
        const current_year_cost = yearly_maintenance + yearly_electricity + yearly_staff + yearly_insurance;

        for (let year = 0; year < 5; year++) {
            const inflated_cost = current_year_cost * Math.pow(1 + INFLATION_RATE, year);
            five_year_costs.push(inflated_cost);
        }

        return {
            infrastructure_cost,
            yearly_costs: {
                maintenance: yearly_maintenance,
                electricity: yearly_electricity,
                staff: yearly_staff,
                insurance: yearly_insurance,
                total_yearly: current_year_cost
            },
            passenger_metrics: {
                daily_passengers: estimated_passengers_daily,
                yearly_passengers
            },
            five_year_projection: five_year_costs,
            total_five_year_cost: five_year_costs.reduce((a, b) => a + b, 0) + infrastructure_cost
        };
    }
}

module.exports = CostCalculator; 
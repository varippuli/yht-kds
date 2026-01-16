document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('/api/routes');
        const routes = await response.json();
        
        const tbody = document.querySelector('#routesTable tbody');
        tbody.innerHTML = routes.map(route => `
            <tr>
                <td>${route.route_name}</td>
                <td>${route.distance_km}</td>
                <td>${route.current_duration_hours}</td>
                <td>${route.fast_train_duration_hours}</td>
                <td>${route.time_saving_percentage}%</td>
                <td>${route.maintenance_cost_yearly?.toLocaleString('tr-TR')} ₺</td>
                <td>${route.electricity_cost_yearly?.toLocaleString('tr-TR')} ₺</td>
                <td>${route.staff_cost_yearly?.toLocaleString('tr-TR')} ₺</td>
                <td>${route.insurance_cost_yearly?.toLocaleString('tr-TR')} ₺</td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Veri yükleme hatası:', error);
        const content = document.querySelector('.dashboard-content');
        content.innerHTML = `<div class="error">Veriler yüklenirken bir hata oluştu: ${error.message}</div>`;
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const API_URL = 'http://localhost:3001';

    fetch(`${API_URL}/api/hizli-tren-tasarruf`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('#hizliTrenTable tbody');
            data.forEach(route => {
                tbody.innerHTML += `
                    <tr>
                        <td>${route.hat_adi}</td>
                        <td>${route.mesafe_km}</td>
                        <td>${route.mevcut_sure_saat}</td>
                        <td>${route.hizli_tren_sure_saat}</td>
                        <td>${route.tasarruf_yuzde}%</td>
                    </tr>
                `;
            });
        })
        .catch(error => console.error('Error:', error));

    fetch(`${API_URL}/api/train-routes`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('#trainRoutesTable tbody');
            data.forEach(route => {
                tbody.innerHTML += `
                    <tr>
                        <td>${route.route_name}</td>
                        <td>${route.distance_km}</td>
                        <td>${route.current_duration_hours}</td>
                        <td>${route.fast_train_duration_hours}</td>
                        <td>${route.time_saving_percentage}%</td>
                    </tr>
                `;
            });
        })
        .catch(error => console.error('Error:', error));

    fetch(`${API_URL}/api/route-costs`)
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('#routeCostsTable tbody');
            data.forEach(cost => {
                tbody.innerHTML += `
                    <tr>
                        <td>${cost.route_id}</td>
                        <td>${cost.maintenance_cost_yearly}</td>
                        <td>${cost.electricity_cost_yearly}</td>
                        <td>${cost.staff_cost_yearly}</td>
                        <td>${cost.insurance_cost_yearly}</td>
                    </tr>
                `;
            });
        })
        .catch(error => console.error('Error:', error));
}); 
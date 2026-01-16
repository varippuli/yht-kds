class Dashboard {
    constructor() {
        this.loadData();
    }

    async loadData() {
        try {
            const response = await fetch('/api/train-routes');
            
            if (!response.ok) {
                throw new Error('API Hatası: Veriler alınamadı');
            }
            
            const data = await response.json();
            
            if (!data || !Array.isArray(data) || data.length === 0) {
                throw new Error('Veri bulunamadı');
            }

            // Veriler yüklendi ama şu an için bir şey yapmıyoruz
            // Yeni tablolar eklendiğinde burada işlenecek
            console.log('Veriler başarıyla yüklendi');

        } catch (error) {
            this.showError(error.message);
        }
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'background-color: #ffebee; color: #c62828; padding: 10px; margin: 10px; border-radius: 4px;';
        errorDiv.textContent = message;
        document.querySelector('.dashboard-content').prepend(errorDiv);
    }
} 
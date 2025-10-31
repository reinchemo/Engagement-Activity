// Realistic product data with normal prices
const products = [{
        id: 1,
        name: "Wireless Earbuds",
        price: "$79",
        image: "🎧",
        color: "linear-gradient(45deg, #667eea, #764ba2)",
        clicks: 0,
        impressions: 2500,
        conversions: 0,
        revenue: 0,
        dailyTrend: [45, 52, 38, 61, 55, 48, 67]
    },
    {
        id: 2,
        name: "Smartphone Case",
        price: "$25",
        image: "📱",
        color: "linear-gradient(45deg, #f093fb, #f5576c)",
        clicks: 0,
        impressions: 1800,
        conversions: 0,
        revenue: 0,
        dailyTrend: [32, 28, 41, 35, 39, 44, 37]
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: "$59",
        image: "🔊",
        color: "linear-gradient(45deg, #4facfe, #00f2fe)",
        clicks: 0,
        impressions: 3200,
        conversions: 0,
        revenue: 0,
        dailyTrend: [58, 63, 51, 72, 65, 59, 78]
    },
    {
        id: 4,
        name: "Fitness Tracker",
        price: "$89",
        image: "⌚",
        color: "linear-gradient(45deg, #43e97b, #38f9d7)",
        clicks: 0,
        impressions: 4100,
        conversions: 0,
        revenue: 0,
        dailyTrend: [71, 68, 82, 75, 79, 86, 93]
    },
    {
        id: 5,
        name: "Laptop Sleeve",
        price: "$35",
        image: "💼",
        color: "linear-gradient(45deg, #ff9a9e, #fecfef)",
        clicks: 0,
        impressions: 1500,
        conversions: 0,
        revenue: 0,
        dailyTrend: [23, 19, 28, 25, 31, 27, 34]
    },
    {
        id: 6,
        name: "Desk Lamp",
        price: "$45",
        image: "💡",
        color: "linear-gradient(45deg, #a8edea, #fed6e3)",
        clicks: 0,
        impressions: 2200,
        conversions: 0,
        revenue: 0,
        dailyTrend: [29, 34, 26, 38, 32, 41, 36]
    }
];

let currentChartType = 'clicks';
let charts = {};
let selectedProduct = null;

// Initialize the application
function initApp() {
    displayProducts();
    setupEventListeners();
    createCharts();
    updateDashboard(); // Initialize with actual data
}

// Display products with enhanced interactivity
function displayProducts() {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image" style="background: ${product.color}">
                ${product.image}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <div class="product-stats">
                    <span><i class="fas fa-mouse-pointer"></i> ${product.clicks}</span>
                    <span><i class="fas fa-shopping-cart"></i> ${product.conversions}</span>
                    <span><i class="fas fa-dollar-sign"></i> ${product.revenue}</span>
                </div>
            </div>
        `;

        // Click event for product interaction - FIXED
        productCard.addEventListener('click', () => {
            handleProductClick(product);
            // Force immediate UI update
            displayProducts();
            updateDashboard();
        });

        container.appendChild(productCard);
    });
}

// Handle product clicks with real-time updates - FIXED LOGIC
function handleProductClick(product) {
    console.log('Clicked product:', product.name);

    // Update product metrics - FIXED CONVERSION LOGIC
    product.clicks++;

    // More realistic conversion logic (15% chance)
    const conversionChance = Math.random();
    if (conversionChance > 0.85) { // 15% conversion rate
        product.conversions++;
        const priceValue = parseInt(product.price.replace('$', '').replace(',', ''));
        product.revenue += priceValue;
        console.log(`Conversion! Revenue: $${priceValue}`);
    }

    selectedProduct = product;

    // Update charts immediately
    updateCharts();

    // Show modal with detailed analytics
    showProductModal(product);
}

// Update dashboard with real-time metrics - FIXED
function updateDashboard() {
    const totalClicks = products.reduce((sum, product) => sum + product.clicks, 0);
    const totalConversions = products.reduce((sum, product) => sum + product.conversions, 0);
    const totalRevenue = products.reduce((sum, product) => sum + product.revenue, 0);
    const totalImpressions = products.reduce((sum, product) => sum + product.impressions, 0);

    console.log('Dashboard Update:', { totalClicks, totalConversions, totalRevenue });

    const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : 0;
    const conversionRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(2) : 0;

    // Update metric cards - FIXED: Direct update without complex animation for now
    document.getElementById('totalClicks').textContent = totalClicks.toLocaleString();
    document.getElementById('totalConversions').textContent = totalConversions.toLocaleString();
    document.getElementById('totalRevenue').textContent = `$${totalRevenue.toLocaleString()}`;
    document.getElementById('ctrRate').textContent = `${ctr}%`;

    // Update change indicators with realistic random changes
    document.getElementById('clickChange').textContent = `+${Math.floor(Math.random() * 12 + 5)}% today`;
    document.getElementById('conversionChange').textContent = `+${Math.floor(Math.random() * 8 + 3)}% today`;
    document.getElementById('revenueChange').textContent = `+${Math.floor(Math.random() * 15 + 8)}% today`;
    document.getElementById('ctrChange').textContent = `+${Math.floor(Math.random() * 5 + 2)}% today`;
}

// Create interactive charts
function createCharts() {
    const mainCtx = document.getElementById('mainChart').getContext('2d');

    // Main chart (updates based on user selection)
    charts.main = new Chart(mainCtx, {
        type: 'bar',
        data: getChartData('clicks'),
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: 'Product Performance' },
                legend: { position: 'top' }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Update charts based on current data
function updateCharts() {
    if (charts.main) {
        charts.main.data = getChartData(currentChartType);
        charts.main.update('active');
    }
}

// Get data for main chart based on selected metric
function getChartData(metric) {
    const labels = products.map(p => p.name);
    let data;

    switch (metric) {
        case 'revenue':
            data = products.map(p => p.revenue);
            break;
        case 'conversions':
            data = products.map(p => p.conversions);
            break;
        default: // clicks
            data = products.map(p => p.clicks);
    }

    const colors = ['#4361ee', '#3a0ca3', '#4cc9f0', '#7209b7', '#560bad', '#480ca8'];

    return {
        labels: labels,
        datasets: [{
            label: metric.charAt(0).toUpperCase() + metric.slice(1),
            data: data,
            backgroundColor: colors,
            borderColor: colors,
            borderWidth: 2,
            borderRadius: 8
        }]
    };
}

// Show product detail modal
function showProductModal(product) {
    const modal = document.getElementById('productModal');
    const content = document.getElementById('modalContent');

    content.innerHTML = `
        <div class="modal-product-header">
            <div class="modal-product-image" style="background: ${product.color}">
                ${product.image}
            </div>
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <p class="product-price">${product.price}</p>
            </div>
        </div>
        <div class="modal-metrics">
            <div class="metric-row">
                <div class="metric-item">
                    <h4>Clicks</h4>
                    <p>${product.clicks}</p>
                </div>
                <div class="metric-item">
                    <h4>Impressions</h4>
                    <p>${product.impressions.toLocaleString()}</p>
                </div>
                <div class="metric-item">
                    <h4>Conversions</h4>
                    <p>${product.conversions}</p>
                </div>
                <div class="metric-item">
                    <h4>Revenue</h4>
                    <p>$${product.revenue.toLocaleString()}</p>
                </div>
            </div>
        </div>
        <div class="performance-stats">
            <h4>Performance Metrics</h4>
            <div class="stats-grid">
                <div class="stat">
                    <span class="stat-label">CTR</span>
                    <span class="stat-value">${((product.clicks / product.impressions) * 100).toFixed(2)}%</span>
                </div>
                <div class="stat">
                    <span class="stat-label">Conversion Rate</span>
                    <span class="stat-value">${product.clicks > 0 ? ((product.conversions / product.clicks) * 100).toFixed(2) : 0}%</span>
                </div>
                <div class="stat">
                    <span class="stat-label">Revenue per Click</span>
                    <span class="stat-value">$${product.clicks > 0 ? (product.revenue / product.clicks).toFixed(2) : 0}</span>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'block';
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeBtn').addEventListener('click', toggleTheme);

    // Chart type buttons
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentChartType = e.target.dataset.chart;
            updateCharts();
        });
    });

    // Modal close
    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('productModal').style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('productModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Theme toggle function
function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const themeBtn = document.getElementById('themeBtn');

    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initApp);
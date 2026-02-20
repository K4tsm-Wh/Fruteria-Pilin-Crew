/* ============================================================
   LA GARZA FRESH — Lógica del Dashboard (dashboard.js)
   Configuración de Chart.js, tabla de inventario, KPIs,
   edición de stock inline, exportación CSV
   ============================================================ */

(() => {
  'use strict';

  let salesChart = null;
  let categoryChart = null;
  let stockChart = null;
  let initialized = false;
  let dashboardProducts = [];

  // ============================================================
  // HELPER — Formato CLP
  // ============================================================
  function formatCLP(amount) {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  // ============================================================
  // 1. PALETA DE COLORES
  // ============================================================
  const COLORS = {
    forestGreen:     '#2D5A27',
    forestGreenLight:'#3D7A35',
    lime:            '#7CB342',
    earthyBrown:     '#6B4226',
    orange:          '#FF8F00',
    red:             '#E53935',
    blue:            '#1E88E5',
    gray200:         '#EEEEEE',
    gray400:         '#BDBDBD',
    white:           '#FFFFFF',
  };

  // Configuración global de Chart.js
  function setChartDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#757575';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.padding = 16;
    Chart.defaults.plugins.tooltip.backgroundColor = '#212121';
    Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 13 };
    Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.displayColors = true;
    Chart.defaults.plugins.tooltip.boxPadding = 4;
  }


  // ============================================================
  // 2. GRÁFICO DE VENTAS SEMANAL (Línea)
  // ============================================================
  function createSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;

    if (salesChart) salesChart.destroy();

    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(45, 90, 39, 0.25)');
    gradient.addColorStop(1, 'rgba(45, 90, 39, 0.02)');

    // Calcular revenue desde historial de ventas
    const salesHistory = JSON.parse(localStorage.getItem("lagarza_sales") || "[]");
    const todayTotal = salesHistory.reduce((sum, s) => {
      const saleDate = new Date(s.date).toDateString();
      const today = new Date().toDateString();
      return saleDate === today ? sum + s.total : sum;
    }, 0);

    const revenueData = [3200000, 2800000, 4100000, 3800000, 4600000, 5200000, 4280000 + todayTotal];

    salesChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
        datasets: [
          {
            label: 'Ingresos (CLP)',
            data: revenueData,
            borderColor: COLORS.forestGreen,
            backgroundColor: gradient,
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: COLORS.white,
            pointBorderColor: COLORS.forestGreen,
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8,
            pointHoverBorderWidth: 3,
          },
          {
            label: 'Pedidos',
            data: [45, 38, 55, 50, 62, 71, 58],
            borderColor: COLORS.lime,
            backgroundColor: 'transparent',
            borderWidth: 2,
            borderDash: [6, 4],
            tension: 0.4,
            pointBackgroundColor: COLORS.white,
            pointBorderColor: COLORS.lime,
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 7,
            yAxisID: 'y1',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              font: { weight: '500' },
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0,0,0,0.04)',
            },
            ticks: {
              callback: (v) => formatCLP(v),
            },
          },
          y1: {
            position: 'right',
            beginAtZero: true,
            grid: {
              display: false,
            },
            ticks: {
              callback: (v) => `${v} pedidos`,
            },
          },
        },
      },
    });
  }


  // ============================================================
  // 3. GRÁFICO DE CATEGORÍAS (Dona)
  // ============================================================
  function createCategoryChart(products) {
    const ctx = document.getElementById('categoryChart');
    if (!ctx) return;

    if (categoryChart) categoryChart.destroy();

    const categories = {};
    products.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });

    const categoryLabels = {
      fruits: 'Frutas',
      vegetables: 'Verduras',
      organic: 'Orgánicos',
      seasonal: 'Temporada',
    };

    const labels = Object.keys(categories).map(c => categoryLabels[c] || c);
    const data = Object.values(categories);

    categoryChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: [
            COLORS.forestGreen,
            COLORS.lime,
            COLORS.orange,
            COLORS.blue,
          ],
          borderColor: COLORS.white,
          borderWidth: 4,
          hoverBorderWidth: 2,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 16,
              font: { size: 12, weight: '500' },
            },
          },
        },
      },
    });
  }


  // ============================================================
  // 4. GRÁFICO DE NIVELES DE STOCK (Barras)
  // ============================================================
  function createStockChart(products) {
    const ctx = document.getElementById('stockChart');
    if (!ctx) return;

    if (stockChart) stockChart.destroy();

    const sortedProducts = [...products].sort((a, b) => {
      const ratioA = a.stock / a.maxStock;
      const ratioB = b.stock / b.maxStock;
      return ratioA - ratioB;
    });

    const labels = sortedProducts.map(p => p.name);
    const stockData = sortedProducts.map(p => p.stock);
    const maxStockData = sortedProducts.map(p => p.maxStock);
    const barColors = sortedProducts.map(p => {
      const ratio = p.stock / p.maxStock;
      if (ratio < 0.25) return COLORS.red;
      if (ratio < 0.5)  return COLORS.orange;
      return COLORS.forestGreen;
    });

    stockChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Stock Actual (Kg)',
            data: stockData,
            backgroundColor: barColors,
            borderRadius: 6,
            borderSkipped: false,
            barPercentage: 0.6,
          },
          {
            label: 'Capacidad Máxima (Kg)',
            data: maxStockData,
            backgroundColor: COLORS.gray200,
            borderRadius: 6,
            borderSkipped: false,
            barPercentage: 0.6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                const product = sortedProducts[context.dataIndex];
                const ratio = ((product.stock / product.maxStock) * 100).toFixed(0);
                return `${context.dataset.label}: ${context.raw} Kg (${ratio}%)`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(0,0,0,0.04)',
            },
            ticks: {
              callback: (v) => `${v} Kg`,
            },
          },
          y: {
            grid: {
              display: false,
            },
            ticks: {
              font: { size: 11, weight: '500' },
            },
          },
        },
      },
    });
  }


  // ============================================================
  // 5. TABLA DE INVENTARIO
  // ============================================================
  function renderInventoryTable(products, filter = 'all') {
    const tbody = document.getElementById('inventoryBody');
    if (!tbody) return;

    let filtered = [...products];
    if (filter === 'low') {
      filtered = filtered.filter(p => (p.stock / p.maxStock) < 0.3);
    } else if (filter === 'expiry') {
      filtered = filtered.filter(p => p.expiryDays <= 4);
    }

    const categoryLabels = {
      fruits: 'Frutas',
      vegetables: 'Verduras',
      organic: 'Orgánicos',
      seasonal: 'Temporada',
    };

    tbody.innerHTML = filtered.map(product => {
      const stockRatio = product.stock / product.maxStock;
      let stockStatus, stockFill;

      if (stockRatio < 0.2) {
        stockStatus = '<span class="status-badge status-badge--critical">⚠ Crítico</span>';
        stockFill = 'low';
      } else if (stockRatio < 0.4) {
        stockStatus = '<span class="status-badge status-badge--low">↓ Bajo</span>';
        stockFill = 'mid';
      } else {
        stockStatus = '<span class="status-badge status-badge--ok">✓ OK</span>';
        stockFill = 'high';
      }

      let expiryBadge;
      if (product.expiryDays <= 2) {
        expiryBadge = `<span class="status-badge status-badge--critical">⏰ ${product.expiryDays}d</span>`;
      } else if (product.expiryDays <= 4) {
        expiryBadge = `<span class="status-badge status-badge--expiry">⏳ ${product.expiryDays}d</span>`;
      } else {
        expiryBadge = `<span style="color: var(--gray-500); font-size: 13px;">${product.expiryDays} días</span>`;
      }

      const categoryLabel = categoryLabels[product.category] || product.category;

      return `
        <tr data-product-id="${product.id}">
          <td>
            <div class="inventory-table__product">
              <img class="inventory-table__thumb"
                   src="${product.image}" alt="${product.name}"
                   onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=60&q=60'" />
              <span class="inventory-table__name">${product.name}</span>
            </div>
          </td>
          <td>${categoryLabel}</td>
          <td>
            <span class="stock-value" id="stock-val-${product.id}">
              <strong>${product.stock}</strong> / ${product.maxStock}
            </span>
          </td>
          <td>
            <div class="stock-bar">
              <div class="stock-bar__fill stock-bar__fill--${stockFill}"
                   style="width: ${Math.round(stockRatio * 100)}%"></div>
            </div>
          </td>
          <td>${stockStatus}</td>
          <td>${expiryBadge}</td>
          <td>
            <button class="edit-stock-btn" onclick="window.LaGarzaDashboard.editStock(${product.id})"
                    aria-label="Editar stock de ${product.name}">
              ✏️ Editar
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }


  // ============================================================
  // 6. EDICIÓN INLINE DE STOCK
  // ============================================================
  function editStock(productId) {
    const product = dashboardProducts.find(p => p.id === productId);
    if (!product) return;

    const row = document.querySelector(`tr[data-product-id="${productId}"]`);
    if (!row) return;

    const stockCell = row.querySelector(`#stock-val-${productId}`);
    if (!stockCell) return;

    const currentStock = product.stock;

    stockCell.innerHTML = `
      <div class="inline-edit">
        <input type="number" class="inline-edit__input" id="stock-input-${productId}"
               value="${currentStock}" min="0" max="${product.maxStock}" />
        <button class="inline-edit__save" onclick="window.LaGarzaDashboard.saveStock(${productId})"
                aria-label="Guardar">✓</button>
        <button class="inline-edit__cancel" onclick="window.LaGarzaDashboard.cancelEdit(${productId})"
                aria-label="Cancelar">✕</button>
      </div>
    `;

    const input = document.getElementById(`stock-input-${productId}`);
    if (input) {
      input.focus();
      input.select();
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') saveStock(productId);
        if (e.key === 'Escape') cancelEdit(productId);
      });
    }
  }

  function saveStock(productId) {
    const input = document.getElementById(`stock-input-${productId}`);
    if (!input) return;

    const newStock = parseInt(input.value, 10);
    const product = dashboardProducts.find(p => p.id === productId);
    if (!product || isNaN(newStock) || newStock < 0) {
      if (window.LaGarza) window.LaGarza.showToast("❌ Valor de stock inválido", "error");
      return;
    }

    product.stock = Math.min(newStock, product.maxStock);

    // Re-renderizar todo
    const activeFilter = document.querySelector('[data-inv-filter].active');
    const filter = activeFilter ? activeFilter.dataset.invFilter : 'all';
    renderInventoryTable(dashboardProducts, filter);
    updateKPIs(dashboardProducts);
    createStockChart(dashboardProducts);

    if (window.LaGarza) window.LaGarza.showToast(`✓ Stock de ${product.name} actualizado a ${product.stock} Kg`, "success");
  }

  function cancelEdit(productId) {
    const activeFilter = document.querySelector('[data-inv-filter].active');
    const filter = activeFilter ? activeFilter.dataset.invFilter : 'all';
    renderInventoryTable(dashboardProducts, filter);
  }


  // ============================================================
  // 7. EXPORTAR CSV
  // ============================================================
  function exportCSV() {
    if (!dashboardProducts.length) return;

    const categoryLabels = {
      fruits: 'Frutas',
      vegetables: 'Verduras',
      organic: 'Orgánicos',
      seasonal: 'Temporada',
    };

    const headers = ['Producto', 'Categoría', 'Stock (Kg)', 'Cap. Máxima', 'Porcentaje', 'Estado', 'Vencimiento (días)'];
    const rows = dashboardProducts.map(p => {
      const ratio = ((p.stock / p.maxStock) * 100).toFixed(0);
      let status = 'OK';
      if (p.stock / p.maxStock < 0.2) status = 'Crítico';
      else if (p.stock / p.maxStock < 0.4) status = 'Bajo';

      return [
        p.name,
        categoryLabels[p.category] || p.category,
        p.stock,
        p.maxStock,
        `${ratio}%`,
        status,
        p.expiryDays,
      ].join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toLocaleDateString('es-CL').replace(/\//g, '-');
    link.download = `inventario_garza_${dateStr}.csv`;
    link.click();

    URL.revokeObjectURL(url);

    if (window.LaGarza) window.LaGarza.showToast("📥 Inventario exportado como CSV", "success");
  }

  // Bind CSV button
  document.addEventListener('DOMContentLoaded', () => {
    const csvBtn = document.getElementById('exportCsvBtn');
    if (csvBtn) csvBtn.addEventListener('click', exportCSV);
  });


  // ============================================================
  // 8. ACTUALIZACIÓN DE KPIs
  // ============================================================
  function updateKPIs(products) {
    const kpiTotal = document.getElementById('kpiTotal');
    const kpiRevenue = document.getElementById('kpiRevenue');
    const kpiLowStock = document.getElementById('kpiLowStock');
    const kpiExpiry = document.getElementById('kpiExpiry');
    const dashboardDate = document.getElementById('dashboardDate');

    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
    const lowStockCount = products.filter(p => (p.stock / p.maxStock) < 0.3).length;
    const nearExpiryCount = products.filter(p => p.expiryDays <= 4).length;

    // Revenue dinámico desde ventas del día
    const salesHistory = JSON.parse(localStorage.getItem("lagarza_sales") || "[]");
    const todayRevenue = salesHistory.reduce((sum, s) => {
      const saleDate = new Date(s.date).toDateString();
      const today = new Date().toDateString();
      return saleDate === today ? sum + s.total : sum;
    }, 0);
    const displayRevenue = 4280000 + todayRevenue;

    if (kpiTotal) kpiTotal.textContent = totalStock;
    if (kpiRevenue) kpiRevenue.textContent = formatCLP(displayRevenue);
    if (kpiLowStock) kpiLowStock.textContent = lowStockCount;
    if (kpiExpiry) kpiExpiry.textContent = nearExpiryCount;

    if (dashboardDate) {
      const now = new Date();
      dashboardDate.textContent = now.toLocaleDateString('es-CL', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
  }


  // ============================================================
  // 9. FILTROS DE INVENTARIO
  // ============================================================
  function setupInventoryFilters(products) {
    document.querySelectorAll('[data-inv-filter]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-inv-filter]').forEach(c =>
          c.classList.toggle('active', c === chip)
        );
        renderInventoryTable(products, chip.dataset.invFilter);
      });
    });
  }


  // ============================================================
  // 10. INICIALIZACIÓN
  // ============================================================
  function init(products) {
    if (initialized) return;
    initialized = true;

    dashboardProducts = products;

    setChartDefaults();

    requestAnimationFrame(() => {
      createSalesChart();
      createCategoryChart(products);
      createStockChart(products);
      renderInventoryTable(products);
      updateKPIs(products);
      setupInventoryFilters(products);
    });
  }

  // Exponer API
  window.LaGarzaDashboard = {
    init,
    editStock,
    saveStock,
    cancelEdit,
    exportCSV,
  };

})();

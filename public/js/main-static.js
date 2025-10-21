// 金星食谱管理系统 - 静态版本
// 适用于GitHub Pages部署

// Global variables
let campuses = [];
let currentGeneration = null;
let dishes = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // 首先加载静态数据
    loadStaticData();
});

function loadStaticData() {
    const script = document.createElement('script');
    script.src = '/js/static-data.js';
    script.onload = function() {
        console.log('Static data loaded successfully');
        initializeApp();
    };
    script.onerror = function() {
        console.error('Failed to load static data');
        showErrorToast('加载静态数据失败');
    };
    document.head.appendChild(script);
}

async function initializeApp() {
    try {
        // 从静态数据加载
        const result = window.staticData.api.getCampuses();
        if (result.success) {
            campuses = result.data;
            renderCampusCheckboxes();
        }

        const dishesResult = window.staticData.api.getDishes();
        if (dishesResult.success) {
            dishes = dishesResult.data;
        }

        setupEventListeners();
        setDefaultDates();

        // Load initial data based on active tab
        const activeTab = document.querySelector('.nav-link.active');
        if (activeTab) {
            const tabId = activeTab.id;
            if (tabId === 'grains-tab') {
                await loadGrainsStatistics();
            } else if (tabId === 'fruits-tab') {
                await loadFruitsStatistics();
            } else if (tabId === 'meat-tab') {
                await loadMeatStatistics();
            } else if (tabId === 'manage-tab') {
                await initializeRecipeManagement();
            }
        }
    } catch (error) {
        console.error('App initialization failed:', error);
        showErrorToast('应用程序初始化失败');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.nav-link').forEach(tab => {
        tab.addEventListener('click', async function(e) {
            e.preventDefault();
            const tabId = this.id;

            // Update active tab
            document.querySelectorAll('.nav-link').forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(content => {
                content.style.display = 'none';
            });

            // Show selected tab content
            const targetContent = document.querySelector('.tab-content[data-tab="' + tabId + '"]');
            if (targetContent) {
                targetContent.style.display = 'block';
            }

            // Load tab-specific data
            if (tabId === 'grains-tab') {
                await loadGrainsStatistics();
            } else if (tabId === 'fruits-tab') {
                await loadFruitsStatistics();
            } else if (tabId === 'meat-tab') {
                await loadMeatStatistics();
            } else if (tabId === 'manage-tab') {
                await initializeRecipeManagement();
            } else if (tabId === 'schedule-tab') {
                await loadScheduleData();
            }
        });
    });

    // Generate button
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', generateRecipes);
    }

    // Refresh statistics button
    const refreshStatsBtn = document.getElementById('refreshStatsBtn');
    if (refreshStatsBtn) {
        refreshStatsBtn.addEventListener('click', refreshStatistics);
    }
}

// Set default dates
function setDefaultDates() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');

    if (startDate && endDate) {
        const today = new Date();
        const monday = new Date(today);
        monday.setDate(today.getDate() - today.getDay() + 1);

        const friday = new Date(monday);
        friday.setDate(monday.getDate() + 4);

        startDate.value = monday.toISOString().split('T')[0];
        endDate.value = friday.toISOString().split('T')[0];
    }
}

// Render campus checkboxes
function renderCampusCheckboxes() {
    const container = document.getElementById('campusCheckboxes');
    if (!container) return;

    container.innerHTML = '';

    campuses.forEach(campus => {
        const div = document.createElement('div');
        div.className = 'form-check';
        div.innerHTML = `
            <input class="form-check-input" type="checkbox" value="${campus.id}" id="campus${campus.id}" checked>
            <label class="form-check-label" for="campus${campus.id}">
                ${campus.name}
            </label>
        `;
        container.appendChild(div);
    });
}

// Load grains statistics
async function loadGrainsStatistics() {
    showLoading('正在加载杂粮统计数据...');

    try {
        const selectedCampusIds = getSelectedCampusIds();
        const startDate = document.getElementById('startDate')?.value;
        const endDate = document.getElementById('endDate')?.value;

        if (!startDate || !endDate || selectedCampusIds.length === 0) {
            hideLoading();
            return;
        }

        let totalStats = {};

        for (const campusId of selectedCampusIds) {
            const stats = window.staticData.api.getStatistics(campusId, startDate, endDate);
            if (stats.success) {
                Object.entries(stats.data).forEach(([name, data]) => {
                    const ingredient = window.staticData.ingredients.find(i => i.name === name);
                    if (ingredient && ingredient.category === 'grains') {
                        if (!totalStats[name]) {
                            totalStats[name] = {
                                total_quantity: 0,
                                unit: data.unit,
                                category: data.category
                            };
                        }
                        totalStats[name].total_quantity += data.total_quantity;
                    }
                });
            }
        }

        renderGrainsTable(totalStats);
        hideLoading();
    } catch (error) {
        console.error('Failed to load grains statistics:', error);
        hideLoading();
        showErrorToast('加载杂粮统计数据失败');
    }
}

// Load fruits statistics
async function loadFruitsStatistics() {
    showLoading('正在加载水果统计数据...');

    try {
        const selectedCampusIds = getSelectedCampusIds();
        const startDate = document.getElementById('startDate')?.value;
        const endDate = document.getElementById('endDate')?.value;

        if (!startDate || !endDate || selectedCampusIds.length === 0) {
            hideLoading();
            return;
        }

        let totalStats = {};

        for (const campusId of selectedCampusIds) {
            const stats = window.staticData.api.getStatistics(campusId, startDate, endDate);
            if (stats.success) {
                Object.entries(stats.data).forEach(([name, data]) => {
                    const ingredient = window.staticData.ingredients.find(i => i.name === name);
                    if (ingredient && ingredient.category === 'fruits') {
                        if (!totalStats[name]) {
                            totalStats[name] = {
                                total_quantity: 0,
                                unit: data.unit,
                                category: data.category
                            };
                        }
                        totalStats[name].total_quantity += data.total_quantity;
                    }
                });
            }
        }

        renderFruitsTable(totalStats);
        hideLoading();
    } catch (error) {
        console.error('Failed to load fruits statistics:', error);
        hideLoading();
        showErrorToast('加载水果统计数据失败');
    }
}

// Load meat statistics
async function loadMeatStatistics() {
    showLoading('正在加载肉类统计数据...');

    try {
        const selectedCampusIds = getSelectedCampusIds();
        const startDate = document.getElementById('startDate')?.value;
        const endDate = document.getElementById('endDate')?.value;

        if (!startDate || !endDate || selectedCampusIds.length === 0) {
            hideLoading();
            return;
        }

        let totalStats = {};

        for (const campusId of selectedCampusIds) {
            const stats = window.staticData.api.getStatistics(campusId, startDate, endDate);
            if (stats.success) {
                Object.entries(stats.data).forEach(([name, data]) => {
                    const ingredient = window.staticData.ingredients.find(i => i.name === name);
                    if (ingredient && (ingredient.category === 'meat' || ingredient.category === 'seafood')) {
                        if (!totalStats[name]) {
                            totalStats[name] = {
                                total_quantity: 0,
                                unit: data.unit,
                                category: data.category
                            };
                        }
                        totalStats[name].total_quantity += data.total_quantity;
                    }
                });
            }
        }

        renderMeatTable(totalStats);
        hideLoading();
    } catch (error) {
        console.error('Failed to load meat statistics:', error);
        hideLoading();
        showErrorToast('加载肉类统计数据失败');
    }
}

// Load schedule data
async function loadScheduleData() {
    showLoading('正在加载食谱表...');

    try {
        const selectedCampusIds = getSelectedCampusIds();
        const startDate = document.getElementById('startDate')?.value;
        const endDate = document.getElementById('endDate')?.value;

        if (!startDate || !endDate || selectedCampusIds.length === 0) {
            hideLoading();
            return;
        }

        const allRecipes = [];

        for (const campusId of selectedCampusIds) {
            const result = window.staticData.api.getRecipes({
                campus_id: campusId,
                start_date: startDate,
                end_date: endDate
            });

            if (result.success) {
                allRecipes.push(...result.data);
            }
        }

        renderScheduleTable(allRecipes, selectedCampusIds);
        hideLoading();
    } catch (error) {
        console.error('Failed to load schedule data:', error);
        hideLoading();
        showErrorToast('加载食谱表失败');
    }
}

// Initialize recipe management
async function initializeRecipeManagement() {
    showLoading('正在加载食谱管理...');

    try {
        await loadRecipes();
        hideLoading();
    } catch (error) {
        console.error('Failed to initialize recipe management:', error);
        hideLoading();
        showErrorToast('初始化食谱管理失败');
    }
}

// Load recipes for management
async function loadRecipes() {
    try {
        const result = window.staticData.api.getRecipes();
        if (result.success) {
            renderRecipesTable(result.data);
        }
    } catch (error) {
        console.error('Failed to load recipes:', error);
        showErrorToast('加载食谱失败');
    }
}

// Get selected campus IDs
function getSelectedCampusIds() {
    const checkboxes = document.querySelectorAll('#campusCheckboxes input:checked');
    return Array.from(checkboxes).map(cb => parseInt(cb.value));
}

// Render grains statistics table
function renderGrainsTable(stats) {
    const tbody = document.getElementById('grainsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    Object.entries(stats).forEach(([name, data]) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${name}</td>
            <td>${data.total_quantity.toFixed(1)} ${data.unit}</td>
            <td>
                <div class="progress">
                    <div class="progress-bar" style="width: ${Math.min(data.total_quantity / 10, 100)}%"></div>
                </div>
            </td>
        `;
    });
}

// Render fruits statistics table
function renderFruitsTable(stats) {
    const tbody = document.getElementById('fruitsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    Object.entries(stats).forEach(([name, data]) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${name}</td>
            <td>${data.total_quantity.toFixed(1)} ${data.unit}</td>
            <td>
                <div class="progress">
                    <div class="progress-bar bg-success" style="width: ${Math.min(data.total_quantity / 5, 100)}%"></div>
                </div>
            </td>
        `;
    });
}

// Render meat statistics table
function renderMeatTable(stats) {
    const tbody = document.getElementById('meatTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    Object.entries(stats).forEach(([name, data]) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${name}</td>
            <td>${data.total_quantity.toFixed(1)} ${data.unit}</td>
            <td>
                <div class="progress">
                    <div class="progress-bar bg-danger" style="width: ${Math.min(data.total_quantity / 8, 100)}%"></div>
                </div>
            </td>
        `;
    });
}

// Render schedule table
function renderScheduleTable(recipes, campusIds) {
    const container = document.getElementById('scheduleContainer');
    if (!container) return;

    // Group recipes by date and meal type
    const recipesByDate = {};

    recipes.forEach(recipe => {
        if (!recipesByDate[recipe.date]) {
            recipesByDate[recipe.date] = {};
        }
        if (!recipesByDate[recipe.date][recipe.meal_type]) {
            recipesByDate[recipe.date][recipe.meal_type] = [];
        }
        recipesByDate[recipe.date][recipe.meal_type].push(recipe);
    });

    // Generate HTML
    let html = '<div class="table-responsive"><table class="table table-bordered">';
    html += '<thead><tr><th>日期</th><th>早餐</th><th>上午加餐</th><th>午餐</th><th>下午加餐</th><th>午点</th></tr></thead><tbody>';

    Object.keys(recipesByDate).sort().forEach(date => {
        html += `<tr><td>${date}</td>`;

        ['早餐', '上午加餐', '午餐', '下午加餐', '午点'].forEach(mealType => {
            html += '<td>';
            if (recipesByDate[date][mealType]) {
                recipesByDate[date][mealType].forEach(recipe => {
                    html += `<div class="small mb-1">${recipe.dish_name}</div>`;
                });
            } else {
                html += '<span class="text-muted">-</span>';
            }
            html += '</td>';
        });

        html += '</tr>';
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// Render recipes management table
function renderRecipesTable(recipes) {
    const tbody = document.getElementById('recipesTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    // Group recipes by dish and meal type to avoid duplicates
    const recipeGroups = {};

    recipes.forEach(recipe => {
        const key = `${recipe.dish_id}-${recipe.meal_type}`;
        if (!recipeGroups[key]) {
            recipeGroups[key] = {
                dish_id: recipe.dish_id,
                dish_name: recipe.dish_name,
                meal_type: recipe.meal_type,
                campuses: new Set(),
                recipes: []
            };
        }
        recipeGroups[key].campuses.add(recipe.campus_id);
        recipeGroups[key].recipes.push(recipe);
    });

    Object.values(recipeGroups).forEach(group => {
        const row = tbody.insertRow();

        let campusDisplay = '';
        if (group.campuses.size === campuses.length) {
            campusDisplay = '总园区';
        } else if (group.campuses.size === 1) {
            const campus = campuses.find(c => group.campuses.has(c.id));
            campusDisplay = campus ? campus.name : '未��园区';
        } else {
            campusDisplay = `${group.campuses.size}个园区`;
        }

        row.innerHTML = `
            <td>${group.dish_name}</td>
            <td>${group.meal_type}</td>
            <td>${campusDisplay}</td>
            <td>${group.recipes[0].date}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editRecipeGroup(${group.dish_id}, '${group.meal_type}')">编辑</button>
                <button class="btn btn-sm btn-danger" onclick="deleteRecipeGroup(${group.dish_id}, '${group.meal_type}')">删除</button>
            </td>
        `;
    });
}

// Generate recipes (simulation)
async function generateRecipes() {
    const selectedCampusIds = getSelectedCampusIds();
    const startDate = document.getElementById('startDate')?.value;
    const endDate = document.getElementById('endDate')?.value;

    if (!startDate || !endDate || selectedCampusIds.length === 0) {
        showErrorToast('请选择园区和日期范围');
        return;
    }

    showLoading('正在生成食谱...');

    try {
        // Simulate generation delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        hideLoading();
        showSuccessToast('食谱生成成功！');

        // Refresh current tab
        const activeTab = document.querySelector('.nav-link.active');
        if (activeTab) {
            activeTab.click();
        }
    } catch (error) {
        console.error('Failed to generate recipes:', error);
        hideLoading();
        showErrorToast('生成食谱失败');
    }
}

// Refresh statistics
async function refreshStatistics() {
    const activeTab = document.querySelector('.nav-link.active');
    if (activeTab) {
        activeTab.click();
    }
}

// Placeholder functions for edit/delete (read-only demo)
function editRecipeGroup(dishId, mealType) {
    showInfoToast('这是演示版本，编辑功能暂不可用');
}

function deleteRecipeGroup(dishId, mealType) {
    showInfoToast('这是演示版本，删除功能暂不可用');
}

// Utility functions
function showLoading(message = '加载中...') {
    // Create or update loading overlay
    let loadingOverlay = document.getElementById('loadingOverlay');
    if (!loadingOverlay) {
        loadingOverlay = document.createElement('div');
        loadingOverlay.id = 'loadingOverlay';
        loadingOverlay.className = 'loading-overlay';
        loadingOverlay.innerHTML = `
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <div class="mt-2">${message}</div>
        `;
        document.body.appendChild(loadingOverlay);
    }
    loadingOverlay.style.display = 'flex';
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
    }
}

function showSuccessToast(message) {
    showToast(message, 'success');
}

function showErrorToast(message) {
    showToast(message, 'error');
}

function showInfoToast(message) {
    showToast(message, 'info');
}

function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '1050';
        document.body.appendChild(toastContainer);
    }

    // Create toast
    const toastId = 'toast-' + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'} border-0" role="alert">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);

    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();

    // Remove toast element after hiding
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}
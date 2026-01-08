let currentPage = 1;
let currentLimit = 8;
let currentSearch = '';
let currentCategory = '';
let currentSort = 'createdAt';

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryLinks = document.querySelectorAll('#categoryList li');
const sortBySelect = document.getElementById('sortBy');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const categoryTitle = document.getElementById('currentCategory');

async function fetchProducts() {
    try {
        productGrid.innerHTML = '<div class="loader"></div>';

        let url = `/api/products?page=${currentPage}&limit=${currentLimit}&sortBy=${currentSort}`;
        if (currentSearch) url += `&search=${encodeURIComponent(currentSearch)}`;
        if (currentCategory) url += `&category=${encodeURIComponent(currentCategory)}`;

        const response = await fetch(url);
        const result = await response.json();

        if (result.success) {
            renderProducts(result.data);
            updatePagination(result.pagination);
        }
    } catch (error) {
        console.error('Error fetching products:', error);
        productGrid.innerHTML = '<p class="error">Failed to load products. Please check your connection.</p>';
    }
}

function renderProducts(products) {
    if (products.length === 0) {
        productGrid.innerHTML = '<p class="error">No products found for this criteria.</p>';
        return;
    }

    productGrid.innerHTML = products.map(product => `
        <div class="product-card" style="animation: fadeInUp 0.5s ease backwards">
            <div class="product-image">
                ${getIcon(product.category)}
            </div>
            <div class="product-category">${product.category}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-desc">${product.description}</div>
            <div class="product-footer">
                <div class="product-price">$${product.price}</div>
                <button class="btn-icon"><i class="fas fa-plus"></i></button>
            </div>
        </div>
    `).join('');
}

function getIcon(category) {
    switch (category.toLowerCase()) {
        case 'electronics': return '<i class="fas fa-laptop"></i>';
        case 'footwear': return '<i class="fas fa-socks"></i>';
        case 'apparel': return '<i class="fas fa-tshirt"></i>';
        case 'accessories': return '<i class="fas fa-watch"></i>';
        default: return '<i class="fas fa-box"></i>';
    }
}

function updatePagination(pagination) {
    pageInfo.innerText = `Page ${pagination.currentPage} of ${pagination.totalPages || 1}`;
    prevBtn.disabled = pagination.currentPage === 1;
    nextBtn.disabled = pagination.currentPage >= pagination.totalPages || pagination.totalPages === 0;
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    currentPage = 1;
    fetchProducts();
});

categoryLinks.forEach(link => {
    link.addEventListener('click', () => {
        categoryLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        currentCategory = link.dataset.category;
        categoryTitle.innerText = link.innerText;
        currentPage = 1;
        fetchProducts();
    });
});

sortBySelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    fetchProducts();
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        fetchProducts();
    }
});

nextBtn.addEventListener('click', () => {
    currentPage++;
    fetchProducts();
});

// Initial Load
fetchProducts();

// Product Data Catalog
const products = [
    {
        id: 1,
        name: "Classic Espresso",
        desc: "Satu shot espresso murni dari biji Arabica pilihan dengan crema tebal.",
        price: 25000,
        category: "hot",
        image: "images/product_espresso.png"
    },
    {
        id: 2,
        name: "Caramel Latte Art",
        desc: "Paduan espresso, susu steam, dan sirup karamel dengan latte art cantik.",
        price: 35000,
        category: "hot",
        image: "images/product_latte.png"
    },
    {
        id: 3,
        name: "Premium Cappuccino",
        desc: "Keseimbangan sempurna antara espresso, susu panas, dan foam tebal.",
        price: 32000,
        category: "hot",
        image: "images/product_cappuccino.png"
    },
    {
        id: 4,
        name: "Signature Cold Brew",
        desc: "Diseduh perlahan selama 18 jam menghasilkan rasa kopi yang smooth dan rendah asam.",
        price: 38000,
        category: "cold",
        image: "images/product_coldbrew.png"
    }
];

// Function buat format harga ke IDR
const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
};

// Function to render products
const renderProducts = (category = 'all') => {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrap">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})" title="Tambah ke keranjang">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
};

// Filter functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        e.target.classList.add('active');
        // Render filtered products
        renderProducts(e.target.dataset.filter);
    });
});

// Mock add to cart function
const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    alert(`${product.name} ditambahkan ke keranjang!`);
};

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(18, 18, 18, 0.95)';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(18, 18, 18, 0.8)';
        nav.style.boxShadow = 'none';
    }
});

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

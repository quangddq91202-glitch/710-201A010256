
const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: "29.990.000đ", img: "https://via.placeholder.com/200x200?text=iPhone+15" },
    { id: 2, name: "MacBook Air M3", price: "27.490.000đ", img: "https://via.placeholder.com/200x200?text=MacBook+M3" },
    { id: 3, name: "iPad Pro M2", price: "21.290.000đ", img: "https://via.placeholder.com/200x200?text=iPad+Pro" },
    { id: 4, name: "Apple Watch Series 9", price: "10.490.000đ", img: "https://via.placeholder.com/200x200?text=Apple+Watch" },
    { id: 5, name: "AirPods Pro 2", price: "5.990.000đ", img: "https://via.placeholder.com/200x200?text=AirPods" },
    { id: 6, name: "Samsung Galaxy S24 Ultra", price: "26.500.000đ", img: "https://via.placeholder.com/200x200?text=S24+Ultra" }
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const errorMsg = document.getElementById('errorMsg');

function renderProducts(data) {
    if (data.length === 0) {
        productGrid.innerHTML = "";
        errorMsg.style.display = "block";
    } else {
        errorMsg.style.display = "none";
        productGrid.innerHTML = data.map(item => `
            <div class="product-card">
                <img src="${item.img}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.price}</p>
            </div>
        `).join('');
    }
}

searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(keyword)
    );
    renderProducts(filtered);
});

renderProducts(products);
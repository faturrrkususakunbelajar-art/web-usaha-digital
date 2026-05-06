// Data Produk
const products = [
    { id: 1, name: "Burger Sultan", price: 45000, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 2, name: "Pizza Meat Lovers", price: 85000, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 3, name: "Dimsum Mentai", price: 30000, img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500" },
    { id: 4, name: "Es Kopi Gula Aren", price: 18000, img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=500" }
];

let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');
const container = document.getElementById('product-container');

// Fungsi untuk menampilkan produk
function displayProducts() {
    products.forEach(product => {
        const card = `
            <div class="card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Rp ${product.price.toLocaleString('id-ID')}</p>
                <button onclick="addToCart()">Tambah ke Keranjang</button>
            </div>
        `;
        container.innerHTML += card;
    });
}

// Fungsi Tambah Keranjang Sederhana
function addToCart() {
    cartCount++;
    cartDisplay.innerText = cartCount;
    alert("Produk berhasil ditambahkan!");
}

// Jalankan fungsi saat halaman dimuat
displayProducts();

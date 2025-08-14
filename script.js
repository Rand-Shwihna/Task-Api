// دالة إنشاء بطاقة المنتج
function createProductCard(container, product) {
    const card = document.createElement('div');
    card.className = "product-card";
    card.innerHTML = `
        <img src="${product.image}" alt="${product.title}"> 
        <h2>${product.title}</h2>
        <p class="price">$${product.price}</p>
        <button>Add to cart</button>
    `;
    container.appendChild(card);
}

// جلب المنتجات وعرضها (لصفحة index.html)
async function getProducts() {
    const container = document.getElementById("products-container");
    if (!container) return; // إذا لم نكن في صفحة المنتجات، لا تنفذ

    try {
        const res = await fetch("https://fakestoreapi.com/products");
        const products = await res.json();

        // عرض المنتجات الموجودة
        products.forEach(product => createProductCard(container, product));

        // التحقق من وجود منتج جديد في localStorage
        const newProductData = localStorage.getItem("newProduct");
        if (newProductData) {
            const newProduct = JSON.parse(newProductData);
            createProductCard(container, newProduct);
            localStorage.removeItem("newProduct"); // مسح المنتج بعد عرضه
        }
    } catch (error) {
        console.log(error.message);
    }
}
getProducts();

// إضافة منتج جديد (لصفحة add-product.html)
const form = document.getElementById("add-product-form");
if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("product-name").value;
        const price = parseFloat(document.getElementById("product-price").value).toFixed(2);
        const description = document.getElementById("product-description").value;
        const category = document.getElementById("product-category").value;
        const image = document.getElementById("product-image").value;

        const productData = {
            title: name,
            price: parseFloat(price),
            description: description,
            image: image,
            category: category
        };

        try {
            const res = await fetch("https://fakestoreapi.com/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(productData)
            });

            const newProduct = await res.json();
            console.log("تمت إضافة المنتج:", newProduct);

            // حفظ المنتج في localStorage للعرض في الصفحة الرئيسية
            localStorage.setItem("newProduct", JSON.stringify(newProduct));

            // الرجوع إلى الصفحة الرئيسية
            window.location.href = "index.html";
        } catch (error) {
            console.error("خطأ في إضافة المنتج:", error);
            alert("حدث خطأ أثناء إضافة المنتج");
        }
    });
}

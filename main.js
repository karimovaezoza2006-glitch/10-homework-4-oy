const productGrid = document.getElementById("product-grid");

const products = [
  {
    title: "NIVEA yuz uchun krem",
    price: 12.99,
    image: "./images/card1.png",
    rating: { rate: 4.6, count: 210 }
  },
  {
    title: "Erkaklar uchun parfyum",
    price: 25.50,
    image: "./images/card2.png",
    rating: { rate: 4.3, count: 134 }
  },
  {
    title: "Ayollar sumkasi",
    price: 45.00,
    image: "./images/card3.png",
    rating: { rate: 4.8, count: 310 }
  },
  {
    title: "Bolalar uchun shampun",
    price: 8.75,
    image: "./images/card4.png",
    rating: { rate: 4.2, count: 98 }
  },
  {
    title: "Soch uchun gel",
    price: 15.10,
    image: "./images/card5.png",
    rating: { rate: 4.4, count: 157 }
  },
    {
    title: "NIVEA yuz uchun krem",
    price: 12.99,
    image: "./images/card6.png",
    rating: { rate: 4.6, count: 210 }
  },
  {
    title: "Erkaklar uchun parfyum",
    price: 25.50,
    image: "./images/card7.png",
    rating: { rate: 4.3, count: 134 }
  },
  {
    title: "Ayollar sumkasi",
    price: 45.00,
    image: "./images/card8.png",
    rating: { rate: 4.8, count: 310 }
  },
  {
    title: "Bolalar uchun shampun",
    price: 8.75,
    image: "./images/card9.png",
    rating: { rate: 4.2, count: 98 }
  },
  {
    title: "Soch uchun gel",
    price: 15.10,
    image: "./images/card10.png",
    rating: { rate: 4.4, count: 157 }
  },

];

// Ularni sahifaga chiqarish
products.forEach((product, index) => {
  const priceMonthly = Math.floor(product.price * 1200);

  const card = document.createElement("div");
  card.className = " p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1";
  card.setAttribute("data-aos", "fade-up");
  card.setAttribute("data-aos-delay", index * 100);

  card.innerHTML = `
    <img src="${product.image}" alt="${product.title}" class=" mb-2" />
    <h2 class="text-sm font-semibold text-gray-800 line-clamp-2 mb-1">${product.title}</h2>

    <div class="flex items-center text-yellow-500 text-sm mb-1">
      ★ ${product.rating?.rate ?? 4.5}
      <span class="text-gray-500 ml-2">(${product.rating?.count ?? 100} sharhlar)</span>
    </div>

    <div class="text-lg font-bold text-green-600 mb-1">${product.price} $</div>
    <div class="text-sm text-gray-500 mb-3">${priceMonthly} so'm/oyiga</div>

    <button class="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md text-sm">
      Sotib olish
    </button>
  `;

  productGrid.appendChild(card);
});





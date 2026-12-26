const heels = [
  { name: "Rosa Stiletto", type: "stiletto", price: 6500, image: "images/rosa.svg" },
  { name: "Noor Stiletto", type: "stiletto", price: 7200, image: "images/noor.svg" },
  { name: "Ruby Stiletto", type: "stiletto", price: 7500, image: "images/ruby.svg" },
  { name: "Pearl Stiletto", type: "stiletto", price: 7900, image: "images/pearl.svg" },
  { name: "Zara Block", type: "block", price: 5400, image: "images/zara.svg" },
  { name: "Mira Block", type: "block", price: 5800, image: "images/mira.svg" },
  { name: "Sofia Block", type: "block", price: 6100, image: "images/sofia.svg" },
  { name: "Luna Block", type: "block", price: 6300, image: "images/luna.svg" },
  { name: "Sunny Wedge", type: "wedge", price: 4900, image: "images/sunny.svg" },
  { name: "Ivy Wedge", type: "wedge", price: 5200, image: "images/ivy.svg" },
  { name: "Amber Wedge", type: "wedge", price: 5500, image: "images/amber.svg" },
  { name: "Coral Wedge", type: "wedge", price: 5000, image: "images/coral.svg" }
];

const byId = id => document.getElementById(id);
const money = n => "Rs. " + n.toLocaleString("en-US");
const grid = byId("products");
let type = "all";
let cart = {};
try { cart = JSON.parse(localStorage.getItem("lioraCart")) || {}; } catch (e) {}

function showHeels() {
  const text = byId("search").value.toLowerCase();
  const sort = byId("sort").value;
  const list = heels.filter(h => (type === "all" || h.type === type) && h.name.toLowerCase().includes(text));
  if (sort) list.sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);
  grid.innerHTML = list.map(h => `
    <article class="card">
      <img src="${h.image}" alt="${h.name}">
      <h3>${h.name}</h3>
      <p class="kind">${h.type}</p>
      <p class="price">${money(h.price)}</p>
      <button class="btn add" data-name="${h.name}">Add to cart</button>
    </article>`).join("") || "<p>No heels found.</p>";
}

function showCart() {
  const items = heels.filter(h => cart[h.name]);
  byId("cart-items").innerHTML = items.map(h => `
    <li>
      <img src="${h.image}" alt="">
      <div>
        <strong>${h.name}</strong>
        <p>${money(h.price)}</p>
        <div class="qty">
          <button data-name="${h.name}" data-step="-1" aria-label="Remove one">−</button>
          <span>${cart[h.name]}</span>
          <button data-name="${h.name}" data-step="1" aria-label="Add one">+</button>
        </div>
      </div>
    </li>`).join("") || "<li>Your cart is empty.</li>";
  byId("bag-count").textContent = items.reduce((sum, h) => sum + cart[h.name], 0);
  byId("total").textContent = money(items.reduce((sum, h) => sum + h.price * cart[h.name], 0));
}

function changeQty(name, step) {
  cart[name] = (cart[name] || 0) + step;
  if (cart[name] <= 0) delete cart[name];
  try { localStorage.setItem("lioraCart", JSON.stringify(cart)); } catch (e) {}
  showCart();
}

grid.addEventListener("click", e => {
  if (!e.target.classList.contains("add")) return;
  changeQty(e.target.dataset.name, 1);
  e.target.textContent = "Added ✓";
  setTimeout(() => (e.target.textContent = "Add to cart"), 1000);
});

byId("cart-items").addEventListener("click", e => {
  if (e.target.dataset.step) changeQty(e.target.dataset.name, Number(e.target.dataset.step));
});

byId("open-cart").addEventListener("click", () => document.body.classList.add("cart-open"));
["close-cart", "overlay"].forEach(id =>
  byId(id).addEventListener("click", () => document.body.classList.remove("cart-open")));

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    type = button.dataset.type;
    showHeels();
  });
});

byId("search").addEventListener("input", showHeels);
byId("sort").addEventListener("change", showHeels);

document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("form-status").textContent =
    `Thank you, ${name}! This is a demo form, so no message was sent.`;
  e.target.reset();
});

showHeels();
showCart();

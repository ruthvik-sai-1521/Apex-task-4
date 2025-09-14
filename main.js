const products = [
  { id: 1, name: "Smartphone", category: "electronics", price: 600, rating: 4.5, desc: "High-performance smartphone with great camera.", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=80&auto=format&fit=crop" },
  { id: 2, name: "Laptop", category: "electronics", price: 1200, rating: 4.7, desc: "Powerful laptop for work and gaming.", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=80&auto=format&fit=crop" },
  { id: 3, name: "Headphones", category: "electronics", price: 80, rating: 4.3, desc: "Noise-cancelling over-ear headphones.", image: "https://images.unsplash.com/photo-1580894894513-5412f6d4db59?w=900&q=80&auto=format&fit=crop" },
  { id: 4, name: "Smartwatch", category: "electronics", price: 250, rating: 4.4, desc: "Smartwatch with fitness and health tracking.", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop" },
  { id: 5, name: "Gaming Console", category: "electronics", price: 500, rating: 4.8, desc: "Play the latest games with stunning graphics.", image: "https://images.unsplash.com/photo-1606813908379-0d9d2d5bb0d2?w=900&q=80&auto=format&fit=crop" },
  { id: 6, name: "Tablet", category: "electronics", price: 400, rating: 4.2, desc: "Portable tablet for work and play.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900&q=80&auto=format&fit=crop" },

  { id: 7, name: "T-Shirt", category: "clothing", price: 25, rating: 4.0, desc: "Comfortable cotton T-shirt.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80&auto=format&fit=crop" },
  { id: 8, name: "Jeans", category: "clothing", price: 40, rating: 4.2, desc: "Stylish slim-fit denim jeans.", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=80&auto=format&fit=crop" },
  { id: 9, name: "Sneakers", category: "clothing", price: 60, rating: 4.6, desc: "Trendy sneakers for all-day comfort.", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=80&auto=format&fit=crop" },
  { id: 10, name: "Jacket", category: "clothing", price: 90, rating: 4.5, desc: "Warm winter jacket.", image: "https://images.unsplash.com/photo-1618354691438-25e8bd93451e?w=900&q=80&auto=format&fit=crop" },
  { id: 11, name: "Formal Shirt", category: "clothing", price: 55, rating: 4.2, desc: "Perfect formal shirt for office wear.", image: "https://images.unsplash.com/photo-1520975918313-60d2a06c0d29?w=900&q=80&auto=format&fit=crop" },
  { id: 12, name: "Backpack", category: "clothing", price: 70, rating: 4.1, desc: "Durable backpack for travel and school.", image: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=900&q=80&auto=format&fit=crop" },

  { id: 13, name: "Novel Book", category: "books", price: 15, rating: 4.8, desc: "Bestselling novel to enjoy.", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900&q=80&auto=format&fit=crop" },
  { id: 14, name: "Fiction Book", category: "books", price: 20, rating: 4.7, desc: "Amazing fiction story.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900&q=80&auto=format&fit=crop" },
  { id: 15, name: "Cookbook", category: "books", price: 30, rating: 4.6, desc: "Delicious recipes from around the world.", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=900&q=80&auto=format&fit=crop" },

  { id: 16, name: "Kitchen Set", category: "home", price: 300, rating: 4.6, desc: "Complete kitchen utensil set.", image: "https://images.unsplash.com/photo-1588854337236-6889d1a1c507?w=900&q=80&auto=format&fit=crop" },
  { id: 17, name: "Wall Decor", category: "home", price: 45, rating: 4.3, desc: "Beautiful wall decoration.", image: "https://images.unsplash.com/photo-1616627566120-f58b8b6bb42b?w=900&q=80&auto=format&fit=crop" },
  { id: 18, name: "Sofa", category: "home", price: 850, rating: 4.7, desc: "Modern and comfortable sofa set.", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop" },
  { id: 19, name: "Dining Table", category: "home", price: 650, rating: 4.5, desc: "Elegant wooden dining table.", image: "https://images.unsplash.com/photo-1600488999209-e6f57f2c8d4c?w=900&q=80&auto=format&fit=crop" },
  { id: 20, name: "Bed", category: "home", price: 1100, rating: 4.9, desc: "King size bed with storage.", image: "https://images.unsplash.com/photo-1600607689518-6f3fae1f3a06?w=900&q=80&auto=format&fit=crop" }
];

const LS = {
  CART: "ms_cart_v1",
  WISH: "ms_wish_v1",
  USER: "ms_user_v1",
  ORDERS: "ms_orders_v1",
  MESSAGES: "ms_messages_v1",
  SEARCH: "ms_search_v1"
};

function getLS(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch(e) {
    console.error("LS parse error", e);
    return fallback;
  }
}
function setLS(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch(e) { console.error("LS set error", e); }
}

let CART = getLS(LS.CART, []);
let WISH = getLS(LS.WISH, []);
let USER = JSON.parse(localStorage.getItem(LS.USER) || "null");
let ORDERS = getLS(LS.ORDERS, []);
let MESSAGES = getLS(LS.MESSAGES, []);

function q(id) { return document.getElementById(id); }
function money(v){ return Number(v).toFixed(2); }
function findProduct(id){ return products.find(p => Number(p.id) === Number(id)); }
function safeQuerySelector(idList){ 
  for(const id of idList){
    const el = q(id);
    if(el) return el;
  }
  return null;
}

function updateHeaderCounts(){
  const cartEls = document.querySelectorAll("#cartCount, #cartCountHeader, #cart-count, #cart-count-header");
  const wishEls = document.querySelectorAll("#wishCount, #wishCountHeader, #wish-count");
  const profileLink = q("profile-link") || q("userStatus") || q("profileLink");

  cartEls.forEach(el => el.textContent = CART.length);
  wishEls.forEach(el => el.textContent = WISH.length);
  if(profileLink){
    profileLink.textContent = USER ? (USER.name || USER.email.split("@")[0]) : "👤";
  }
}

function createProductCard(p){
  const wrapper = document.createElement("div");
  wrapper.className = "product-card";
  wrapper.innerHTML = `
    <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/fallback-product.png'">
    <h3>${escapeHtml(p.name)}</h3>
    <p class="muted">${escapeHtml(p.category)}</p>
    <p class="price">$${money(p.price)}</p>
    <p class="rating"> ${"⭐".repeat(Math.round(p.rating))} </p>
    <div class="card-actions">
      <button class="add-cart" data-id="${p.id}">Add to cart</button>
      <button class="add-wishlist" data-id="${p.id}">♥ Wishlist</button>
    </div>
  `;
  wrapper.querySelectorAll(".add-cart").forEach(btn => btn.addEventListener("click", (e)=>{
    addToCart(Number(e.currentTarget.dataset.id));
  }));
  wrapper.querySelectorAll(".add-wishlist").forEach(btn => btn.addEventListener("click", (e)=>{
    addToWishlist(Number(e.currentTarget.dataset.id));
  }));
  wrapper.querySelector("img").addEventListener("click", ()=> {
    localStorage.setItem("ms_current_product", p.id);
    window.location.href = "product.html";
  });
  return wrapper;
}

function escapeHtml(s){
  return (""+s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]));
}

function renderFeaturedProducts(){
  const el = safeQuerySelector(["featured-products","featuredProducts","featuredGrid"]);
  if(!el) return;
  const featured = [...products].sort((a,b)=>b.rating-a.rating).slice(0,6);
  el.innerHTML = "";
  featured.forEach(p => el.appendChild(createProductCard(p)));
}

function renderProductsPage(){
  const container = safeQuerySelector(["product-list","productGrid","productsGrid","productGrid"]);
  if(!container) return;
  const categorySel = q("filter-category") || q("categorySelect") || null;
  const sortSel = q("sort-products") || q("sortSelect") || null;

  let currentCategory = categorySel ? categorySel.value : (new URLSearchParams(location.search).get("cat") || "all");
  let currentSort = sortSel ? sortSel.value : "default";

  function applyRender(){
    let list = [...products];
    if(currentCategory && currentCategory !== "all"){
      list = list.filter(p => p.category === currentCategory);
    }
    if(currentSort === "price-low"){
      list.sort((a,b)=>a.price-b.price);
    } else if(currentSort === "price-high"){
      list.sort((a,b)=>b.price-a.price);
    } else if(currentSort === "rating"){
      list.sort((a,b)=>b.rating-a.rating);
    }
    container.innerHTML = "";
    list.forEach(p => container.appendChild(createProductCard(p)));
  }

  if(categorySel){
    categorySel.value = currentCategory;
    categorySel.addEventListener("change", e => { currentCategory = e.target.value; applyRender(); });
  }
  if(sortSel){
    sortSel.addEventListener("change", e => { currentSort = e.target.value; applyRender(); });
  }

  applyRender();
}

function renderProductDetail(){
  const container = safeQuerySelector(["product-details","productDetail","productDetailContainer"]);
  if(!container) return;
  const pid = Number(localStorage.getItem("ms_current_product") || new URLSearchParams(location.search).get("id"));
  if(!pid) { container.innerHTML = "<p>Product not selected.</p>"; return; }
  const p = findProduct(pid);
  if(!p) { container.innerHTML = "<p>Product not found.</p>"; return; }

  container.innerHTML = `
    <div class="product-details">
      <img src="${p.image}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null; this.src='assets/images/fallback-product.png'">
      <div>
        <h2>${escapeHtml(p.name)}</h2>
        <p class="muted">${escapeHtml(p.category)} • ⭐ ${p.rating}</p>
        <p class="price">$${money(p.price)}</p>
        <p>${escapeHtml(p.desc)}</p>
        <div style="margin-top:14px">
          <button class="add-cart" id="pd-addcart">Add to Cart</button>
          <button class="add-wishlist" id="pd-addwish">Add to Wishlist</button>
        </div>
      </div>
    </div>
  `;

  const addCartBtn = q("pd-addcart");
  const addWishBtn = q("pd-addwish");
  if(addCartBtn) addCartBtn.addEventListener("click", ()=> addToCart(p.id));
  if(addWishBtn) addWishBtn.addEventListener("click", ()=> addToWishlist(p.id));
}

function addToCart(id){
  const p = findProduct(id);
  if(!p) return alert("Product not found");
  const existing = CART.find(i=>i.id===p.id);
  if(existing){
    existing.qty = (existing.qty || 1) + 1;
  } else {
    CART.push({...p, qty: 1});
  }
  setLS(LS.CART, CART);
  updateHeaderCounts();
  renderCart(); 
  toast(`${p.name} added to cart`);
}

function removeFromCart(index){
  if(index < 0 || index >= CART.length) return;
  CART.splice(index,1);
  setLS(LS.CART, CART);
  updateHeaderCounts();
  renderCart();
}

function updateCartQty(index, qty){
  qty = Number(qty);
  if(qty <= 0) { removeFromCart(index); return; }
  CART[index].qty = qty;
  setLS(LS.CART, CART);
  updateHeaderCounts();
  renderCart();
}

function cartTotal(){
  return CART.reduce((s,i)=> s + (i.price * (i.qty || 1)), 0);
}

function renderCart(){
  const container = safeQuerySelector(["cart-items","cartItems","cartItemsList","cart-items-list"]);
  const totalEl = safeQuerySelector(["cart-total","cartTotal","cartPageTotal","cart-total-span"]);
  if(!container) return;
  container.innerHTML = "";
  if(CART.length === 0){
    container.innerHTML = "<p>Your cart is empty.</p>";
    if(totalEl) totalEl.textContent = "0.00";
    return;
  }

  CART.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div style="display:flex;gap:12px;align-items:center">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" style="width:90px;height:90px;object-fit:cover;border-radius:8px" onerror="this.onerror=null;this.src='assets/images/fallback-product.png'">
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <div class="muted">${escapeHtml(item.category)}</div>
        </div>
      </div>
      <div style="text-align:right">
        <div>$${money(item.price)}</div>
        <div style="margin-top:8px">Qty: <input type="number" min="1" value="${item.qty||1}" data-idx="${idx}" style="width:70px"></div>
        <div style="margin-top:8px"><button data-idx="${idx}" class="remove-cart small-btn">Remove</button></div>
      </div>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll('input[type="number"]').forEach(inp=> {
    inp.addEventListener("change", e => {
      const idx = Number(e.currentTarget.dataset.idx);
      const val = Number(e.currentTarget.value) || 1;
      updateCartQty(idx, val);
    });
  });
  container.querySelectorAll(".remove-cart").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const idx = Number(e.currentTarget.dataset.idx);
      removeFromCart(idx);
    });
  });

  if(totalEl) totalEl.textContent = money(cartTotal());
}

function addToWishlist(id){
  const p = findProduct(id);
  if(!p) return;
  if(!WISH.some(i=>i.id===p.id)){
    WISH.push({...p});
    setLS(LS.WISH, WISH);
    updateHeaderCounts();
    toast(`${p.name} added to wishlist`);
    renderWishlist();
  } else {
    toast("Already in wishlist");
  }
}

function removeFromWishlist(index){
  WISH.splice(index,1);
  setLS(LS.WISH, WISH);
  updateHeaderCounts();
  renderWishlist();
}

function renderWishlist(){
  const container = safeQuerySelector(["wishlistItems","wishlist-items","wishlistItemsList"]);
  if(!container) return;
  container.innerHTML = "";
  if(WISH.length === 0){
    container.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }
  WISH.forEach((item, idx)=>{
    const li = document.createElement("div");
    li.className = "cart-item";
    li.innerHTML = `
      <div style="display:flex;gap:12px;align-items:center">
        <img src="${item.image}" style="width:90px;height:90px;object-fit:cover;border-radius:8px" onerror="this.onerror=null;this.src='assets/images/fallback-product.png'">
        <div><strong>${escapeHtml(item.name)}</strong><div class="muted">${escapeHtml(item.category)}</div></div>
      </div>
      <div style="text-align:right">
        <div>$${money(item.price)}</div>
        <div style="margin-top:8px">
          <button class="small-btn move-to-cart" data-idx="${idx}">Move to cart</button>
          <button class="small-btn remove-wish" data-idx="${idx}">Remove</button>
        </div>
      </div>
    `;
    container.appendChild(li);
  });

  container.querySelectorAll(".move-to-cart").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const idx = Number(e.currentTarget.dataset.idx);
      const item = WISH[idx];
      addToCart(item.id);
      removeFromWishlist(idx);
    });
  });
  container.querySelectorAll(".remove-wish").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const idx = Number(e.currentTarget.dataset.idx);
      removeFromWishlist(idx);
    });
  });
}

function goToCheckout(){
  if(CART.length === 0) { alert("Your cart is empty"); return; }
  window.location.href = "checkout.html";
}

function renderCheckoutPage(){
  const form = document.querySelector("form");
  const summaryHolder = safeQuerySelector(["checkoutSummary","checkout-summary","checkoutSummaryContainer"]);
  const totalHolder = safeQuerySelector(["checkoutTotal","checkout-total","checkout-total-span"]);
  if(summaryHolder){
    summaryHolder.innerHTML = CART.map(it=> `<div style="display:flex;justify-content:space-between;margin-bottom:6px"><div>${escapeHtml(it.name)} x ${it.qty||1}</div><div>$${money((it.qty||1)*it.price)}</div></div>`).join("");
  }
  if(totalHolder) totalHolder.textContent = money(cartTotal());

  if(form){
    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: CART,
        total: cartTotal(),
        billing: data,
        user: USER
      };
      ORDERS.push(order);
      setLS(LS.ORDERS, ORDERS);
      CART = [];
      setLS(LS.CART, CART);
      updateHeaderCounts();
      window.location.href = "order-success.html";
    });
  }
}

function renderOrderSuccess(){ }

function renderDashboard(){
  const profileSection = q("user-info") || q("profileSection") || q("profile-content");
  const orderListEl = q("orderHistory") || q("ordersList");
  const signinBtn = q("signin-btn");
  if(!profileSection) return;

  if(USER){
    profileSection.innerHTML = `
      <p><strong>Name:</strong> ${escapeHtml(USER.name || USER.email.split("@")[0])}</p>
      <p><strong>Email:</strong> ${escapeHtml(USER.email || "")}</p>
      <div style="margin-top:12px">
        <button id="signoutBtn" class="small-btn">Sign out</button>
      </div>
    `;
    const signoutBtn = q("signoutBtn");
    if(signoutBtn) signoutBtn.addEventListener("click", ()=>{
      USER = null;
      localStorage.removeItem(LS.USER);
      updateHeaderCounts();
      window.location.href = "index.html";
    });
  } else {
    profileSection.innerHTML = `
      <p>You are not signed in.</p>
      <form id="signinForm" class="dashboard-form">
        <input name="name" id="signinName" placeholder="Full name" required>
        <input name="email" id="signinEmail" type="email" placeholder="Email" required>
        <button type="submit">Sign In</button>
      </form>
    `;
    const signinForm = q("signinForm");
    if(signinForm) signinForm.addEventListener("submit", (e)=>{
      e.preventDefault();
      const name = q("signinName").value.trim();
      const email = q("signinEmail").value.trim();
      USER = { name, email };
      localStorage.setItem(LS.USER, JSON.stringify(USER));
      updateHeaderCounts();
      renderDashboard();
    });
  }

  if(orderListEl){
    orderListEl.innerHTML = "";
    if(ORDERS.length === 0) orderListEl.innerHTML = "<p class='muted'>No orders yet.</p>";
    else {
      ORDERS.slice().reverse().forEach(o=>{
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<div><strong>Order #${o.id}</strong><div class="muted">${o.date}</div></div><div style="text-align:right">Items: ${o.items.length} • <strong>$${money(o.total)}</strong></div>`;
        orderListEl.appendChild(div);
      });
    }
  }
}

function setupContactForm(){
  const form = document.querySelector(".contact-form") || document.querySelector("form");
  if(!form) return;
  if(!form.querySelector("textarea")) return;
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    MESSAGES.push({...data, date: new Date().toLocaleString()});
    setLS(LS.MESSAGES, MESSAGES);
    alert("Message sent — thank you!");
    form.reset();
  });
}

function setupGlobalSearch(){
  const inputs = document.querySelectorAll("input[placeholder*='Search'], input[id*='search'], input[class*='search']");
  inputs.forEach(inp=>{
    inp.addEventListener("keypress", (e)=>{
      if(e.key === "Enter"){
        const qv = inp.value.trim();
        if(!qv) return;
        localStorage.setItem(LS.SEARCH, qv);
        window.location.href = "search.html";
      }
    });
  });
}
function renderSearchResults(){
  const query = localStorage.getItem(LS.SEARCH) || "";
  const container = safeQuerySelector(["productGrid","product-list","productGridSearch","productGrid"]);
  if(!container) return;
  const results = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.desc.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
  container.innerHTML = "";
  if(results.length === 0){
    container.innerHTML = `<p>No results for "${escapeHtml(query)}"</p>`;
    return;
  }
  results.forEach(p => container.appendChild(createProductCard(p)));
}

function toast(msg){
  try {
    let t = document.createElement("div");
    t.textContent = msg;
    t.style = "position:fixed;bottom:90px;right:20px;background:rgba(0,0,0,0.8);color:#fff;padding:10px 14px;border-radius:8px;z-index:2000";
    document.body.appendChild(t);
    setTimeout(()=> t.remove(), 1800);
  } catch(e){}
}

function init(){
  updateHeaderCounts();

  renderFeaturedProducts();

  renderProductsPage();

  renderProductDetail();

  renderCart();

  renderWishlist();

  renderCheckoutPage();

  renderDashboard();

  setupContactForm();

  setupGlobalSearch();
  if(location.pathname.endsWith("search.html") || location.href.includes("search.html")){
    renderSearchResults();
  }

  const checkoutBtn = q("checkout-btn") || q("checkoutBtn") || q("checkoutBtnHeader");
  if(checkoutBtn) checkoutBtn.addEventListener("click", goToCheckout);

  const inlineCheckout = document.querySelectorAll("[data-action='checkout']");
  inlineCheckout.forEach(b => b.addEventListener("click", goToCheckout));
}

document.addEventListener("DOMContentLoaded", init);

window.addToCart = addToCart;
window.addToWishlist = addToWishlist;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.goToCheckout = goToCheckout;
window.renderProductsPage = renderProductsPage;
window.renderWishlist = renderWishlist;

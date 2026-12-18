const products = [
  {id:1,name:"Relaxed Cotton Shirt",category:"Tops",price:1299,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Everyday Denim",category:"Bottoms",price:1799,tag:"NEW",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Soft Summer Dress",category:"Dresses",price:2199,tag:"POPULAR",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Classic Knit Sweater",category:"Tops",price:1899,tag:"",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Minimal Jacket",category:"Outerwear",price:2699,tag:"NEW",image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Casual Wide-Leg Pants",category:"Bottoms",price:1599,tag:"",image:"https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=800&q=85"}
];

let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("threadStyleCart") || "[]");
const grid = document.getElementById("productGrid");
const money = amount => "₹" + amount.toLocaleString("en-IN");

function renderProducts(){
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const shown = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));
  document.getElementById("productTotal").textContent = `${shown.length} ${shown.length === 1 ? "piece" : "pieces"}`;
  grid.innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag ? `<span class="tag">${p.tag}</span>` : ""}</div>
      <div class="product-info"><div><h3 class="product-name">${p.name}</h3><p class="product-category">${p.category}</p></div><span class="price">${money(p.price)}</span></div>
      <button class="add-button" data-add="${p.id}">ADD TO BAG +</button>
    </article>`).join("") : '<p class="no-results">No clothes found. Try another search.</p>';
}

function saveCart(){localStorage.setItem("threadStyleCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartSubtotal").textContent=money(cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0));
  const holder=document.getElementById("cartItems");
  holder.innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)} × ${item.qty}</p><button class="remove-button" data-remove="${p.id}">Remove</button></div><strong>${money(p.price*item.qty)}</strong></div>`}).join(""):'<p class="empty-cart">Your bag is waiting for something good.</p>';
}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("show",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open));}

document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("searchInput").addEventListener("input",renderProducts);
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){addToCart(Number(b.dataset.add));b.textContent="ADDED ✓";setTimeout(()=>b.textContent="ADD TO BAG +",900);}});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==Number(b.dataset.remove));saveCart();}});
document.getElementById("cartToggle").addEventListener("click",()=>toggleCart(true));
document.getElementById("closeCart").addEventListener("click",()=>toggleCart(false));
document.getElementById("overlay").addEventListener("click",()=>toggleCart(false));
document.getElementById("checkoutButton").addEventListener("click",()=>alert("Thanks for trying Thread & Style! This demo does not process real payments."));
renderProducts();renderCart();

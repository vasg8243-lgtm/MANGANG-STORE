// AKP Store starter data. Replace sample products with your real products.
const WHATSAPP_NUMBER = "916009804121"; // Replace with your WhatsApp number, including country code.
const products = [
  {id:1,name:"Everyday Sneakers",category:"Fashion",price:1299,emoji:"👟",label:"POPULAR",tone:"#eef0e9"},
  {id:2,name:"Wireless Headphones",category:"Electronics",price:1899,emoji:"🎧",label:"TRENDING",tone:"#e9edf2"},
  {id:3,name:"Classic Wrist Watch",category:"Fashion",price:999,emoji:"⌚",label:"NEW",tone:"#f2ece4"},
  {id:4,name:"Smartphone Stand",category:"Accessories",price:349,emoji:"📱",label:"",tone:"#e8f0ed"},
  {id:5,name:"Skincare Essentials",category:"Beauty",price:799,emoji:"🧴",label:"",tone:"#f4eae9"},
  {id:6,name:"Home Table Lamp",category:"Home",price:1199,emoji:"💡",label:"",tone:"#f2efe5"},
  {id:7,name:"Travel Backpack",category:"Accessories",price:1499,emoji:"🎒",label:"POPULAR",tone:"#e9eee9"},
  {id:8,name:"Coffee Mug Set",category:"Home",price:499,emoji:"☕",label:"",tone:"#eee9e3"}
];
let cart = [];
let activeCategory = "All";
const categories = ["All","Fashion","Electronics","Accessories","Beauty","Home"];
const grid = document.getElementById("productGrid");
const filters = document.getElementById("filters");
const money = n => "₹" + n.toLocaleString("en-IN");

function renderFilters(){
  filters.innerHTML = categories.map(c=>`<button class="filter-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  filters.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderFilters();renderProducts();}));
}
function renderProducts(){
  const term = document.getElementById("searchInput").value.toLowerCase();
  const shown = products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term)));
  grid.innerHTML = shown.length ? shown.map(p=>`
    <article class="product-card">
      <div class="product-art" style="background:${p.tone}">${p.label?`<span class="product-label">${p.label}</span>`:""}<span class="emoji">${p.emoji}</span></div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">+ Add</button></div></div>
    </article>`).join("") : `<p>No products found. Try another search.</p>`;
  grid.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});renderCart();showToast("Added to your cart");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();}
function cartTotal(){return cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(cartTotal());
  const target=document.getElementById("cartItems");
  target.innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><div><b>${p.name}</b><small>${money(p.price)} each · ${money(p.price*item.qty)}</small></div><div class="quantity"><button data-change="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-change="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div>`}).join(""):`<p class="empty-cart">Your cart is empty. Add something you love!</p>`;
  target.querySelectorAll("[data-change]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.change),Number(b.dataset.delta))));
}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2000);}
function toggleCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("overlay").classList.toggle("show",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open));}
function makeOrderMessage(){return "Hello MANGANG STORE! I would like to place an order:\n"+cart.map(item=>{const p=products.find(x=>x.id===item.id);return `• ${p.name} × ${item.qty} = ${money(p.price*item.qty)}`}).join("\n")+"\nSubtotal: "+money(cartTotal())+"\nPlease confirm availability, delivery charges and payment details."}
function whatsappOrder(){if(!cart.length){showToast("Your cart is empty");return;}if(WHATSAPP_NUMBER.includes("X")){showToast("Please add AKP's WhatsApp number in script.js");return;}window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(makeOrderMessage()),"_blank","noopener");}
document.getElementById("openCart").addEventListener("click",()=>toggleCart(true));
document.getElementById("closeCart").addEventListener("click",()=>toggleCart(false));
document.getElementById("overlay").addEventListener("click",()=>toggleCart(false));
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("whatsappCheckout").addEventListener("click",whatsappOrder);
document.getElementById("paymentCheckout").addEventListener("click",()=>showToast("Online payments are not connected yet. Contact AKP to set up a gateway."));
document.getElementById("contactWhatsApp").addEventListener("click",e=>{if(WHATSAPP_NUMBER.includes("X")){e.preventDefault();showToast("MANGANG STORE WhatsApp contact is configured");}else e.currentTarget.href="https://wa.me/"+WHATSAPP_NUMBER;});
document.getElementById("year").textContent=new Date().getFullYear();
renderFilters();renderProducts();renderCart();

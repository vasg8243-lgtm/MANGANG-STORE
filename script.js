
const WHATSAPP_NUMBER = "916009804121";

const products = [
{id:1,name:"Everyday Sneakers",category:"Fashion",price:1299,emoji:"👟",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",label:"POPULAR"},
{id:2,name:"Wireless Headphones",category:"Electronics",price:1899,emoji:"🎧",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",label:"TRENDING"},
{id:3,name:"Classic Wrist Watch",category:"Fashion",price:999,emoji:"⌚",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",label:"NEW"},
{id:4,name:"Smartphone Stand",category:"Accessories",price:349,emoji:"📱",image:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=700",label:""},
{id:5,name:"Skincare Essentials",category:"Beauty",price:799,emoji:"🧴",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",label:""},
{id:6,name:"Home Table Lamp",category:"Home",price:1199,emoji:"💡",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",label:""},
{id:7,name:"Travel Backpack",category:"Accessories",price:1499,emoji:"🎒",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",label:"POPULAR"},
{id:8,name:"Coffee Mug Set",category:"Home",price:499,emoji:"☕",image:"https://images.unsplash.com/photo-1514228742587-6b1558fafa78?w=700",label:""}
];

let cart = [];
let activeCategory = "All";
const categories = ["All","Fashion","Electronics","Accessories","Beauty","Home"];
const grid = document.getElementById("productGrid");
const filters = document.getElementById("filters");
const money = n => "₹" + n.toLocaleString("en-IN");

function renderFilters(){
filters.innerHTML = categories.map(c =>
`<button class="filter-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`
).join("");
filters.querySelectorAll("button").forEach(b =>
b.addEventListener("click",()=>{
activeCategory=b.dataset.category;
renderFilters();
renderProducts();
}));
}

function renderProducts(){
const term=document.getElementById("searchInput").value.toLowerCase();
const shown=products.filter(p=>
(activeCategory==="All"||p.category===activeCategory)&&
p.name.toLowerCase().includes(term)
);
grid.innerHTML=shown.length?shown.map(p=>`
<article class="product-card">
<div class="product-art" style="position:relative;overflow:hidden;background:#f0f2ec">
${p.label?`<span class="product-label">${p.label}</span>`:""}
<img src="${p.image}" alt="${p.name}" loading="lazy"
style="width:100%;height:210px;object-fit:cover;display:block"
onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
<span style="display:none;font-size:55px;text-align:center;padding:65px">${p.emoji}</span>
</div>
<div class="product-info">
<span class="product-category">${p.category}</span>
<h3>${p.name}</h3>
<div class="product-bottom">
<span class="price">${money(p.price)}</span>
<button class="add-button" data-add="${p.id}">+ Add</button>
</div>
</div>
</article>`).join(""):"<p>No products found.</p>";
grid.querySelectorAll("[data-add]").forEach(b=>
b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
}

function addToCart(id){
const item=cart.find(x=>x.id===id);
item?item.qty++:cart.push({id,qty:1});
renderCart();
showToast("Added to your cart");
}

function changeQty(id,delta){
const item=cart.find(x=>x.id===id);
if(!item)return;
item.qty+=delta;
if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
renderCart();
}

function cartTotal(){
return cart.reduce((sum,item)=>
sum+products.find(p=>p.id===item.id).price*item.qty,0);
}

function renderCart(){
const count=cart.reduce((s,x)=>s+x.qty,0);
document.getElementById("cartCount").textContent=count;
document.getElementById("cartTotal").textContent=money(cartTotal());
const target=document.getElementById("cartItems");
target.innerHTML=cart.length?cart.map(item=>{
const p=products.find(x=>x.id===item.id);
return `<div class="cart-item">
<div><b>${p.name}</b><small>${money(p.price)} each</small></div>
<div><button data-change="${p.id}" data-delta="-1">−</button>
${item.qty}
<button data-change="${p.id}" data-delta="1">+</button></div>
</div>`;
}).join(""):'<p class="empty-cart">Your cart is empty.</p>';
target.querySelectorAll("[data-change]").forEach(b=>
b.addEventListener("click",()=>changeQty(Number(b.dataset.change),Number(b.dataset.delta))));
}

function showToast(msg){
const t=document.getElementById("toast");
t.textContent=msg;
t.classList.add("show");
setTimeout(()=>t.classList.remove("show"),2000);
}

function toggleCart(open){
document.getElementById("cartDrawer").classList.toggle("open",open);
document.getElementById("overlay").classList.toggle("show",open);
}

function whatsappOrder(){
if(!cart.length){showToast("Your cart is empty");return;}
const message="Hello MANGANG STORE! I would like to place an order:\n"+
cart.map(item=>{
const p=products.find(x=>x.id===item.id);
return `• ${p.name} × ${item.qty} = ${money(p.price*item.qty)}`;
}).join("\n")+
"\nSubtotal: "+money(cartTotal())+
"\nPlease confirm availability, delivery charges and payment details.";
window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank");
}

document.getElementById("openCart").addEventListener("click",()=>toggleCart(true));
document.getElementById("closeCart").addEventListener("click",()=>toggleCart(false));
document.getElementById("overlay").addEventListener("click",()=>toggleCart(false));
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("whatsappCheckout").addEventListener("click",whatsappOrder);
document.getElementById("paymentCheckout").addEventListener("click",()=>showToast("Contact us to arrange payment."));
document.getElementById("contactWhatsApp").href="https://wa.me/"+WHATSAPP_NUMBER;
document.getElementById("year").textContent=new Date().getFullYear();

renderFilters();
renderProducts();
renderCart();

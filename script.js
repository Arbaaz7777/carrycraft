const products = [
 {id:1,name:"The Everyday Tote",category:"Tote",price:1899,tag:"Bestseller",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"The City Shoulder",category:"Handbag",price:2299,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"The Weekend Pack",category:"Backpack",price:2499,tag:"Everyday",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"The Mini Crossbody",category:"Handbag",price:1499,tag:"Light carry",image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"The Market Carryall",category:"Tote",price:1699,tag:"Easy days",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"The Getaway Duffel",category:"Travel",price:2999,tag:"Travel edit",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"The Classic Satchel",category:"Handbag",price:2199,tag:"Timeless",image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"The Trail Backpack",category:"Backpack",price:2799,tag:"On the move",image:"https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
let activeCategory = "All";
const money = value => "₹" + value.toLocaleString("en-IN");
const grid = document.getElementById("productGrid");

function renderProducts(){
 const visible = products.filter(p => activeCategory === "All" || p.category === activeCategory);
 grid.innerHTML = visible.map(p => `
  <article class="product-card">
   <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
   <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">Add to bag +</button></div></div>
  </article>`).join("");
}
function addToCart(id){const found=cart.find(i=>i.id===id);if(found)found.qty++;else cart.push({id,qty:1});renderCart();openCart();}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);renderCart();}
function removeItem(id){cart=cart.filter(i=>i.id!==id);renderCart();}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0),total=cart.reduce((s,i)=>s+i.qty*products.find(p=>p.id===i.id).price,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="cart-item"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button onclick="changeQty(${p.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove-item" onclick="removeItem(${p.id})">Remove</button></div>`}).join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");}
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest("button[data-category]");if(!btn)return;activeCategory=btn.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("show"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("checkoutButton").addEventListener("click",()=>alert("Thanks for exploring CarryCraft! This is a demo storefront. Connect a payment provider and order backend to accept real orders."));
renderProducts();renderCart();

// Custom enquiry: replace the placeholder below with the business WhatsApp number.
// Use country code + number only, without +, spaces or dashes (India example: 919876543210).
const BUSINESS_WHATSAPP_NUMBER = "91XXXXXXXXXX";
const customForm = document.getElementById("customOrderForm");
if (customForm) {
  customForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const data = new FormData(customForm);
    const fields = [
      ["Name", "name"], ["Customer phone", "phone"], ["Bag type", "bagType"],
      ["Quantity", "quantity"], ["Material", "material"], ["Colour", "colour"],
      ["Size / dimensions", "dimensions"], ["Design details", "details"]
    ];
    const message = "Hello CarryCraft! I would like to enquire about a custom-made bag.\\n\\n" +
      fields.map(([label, key]) => label + ": " + (data.get(key) || "Not specified")).join("\\n");
    const status = document.getElementById("formStatus");
    if (BUSINESS_WHATSAPP_NUMBER.includes("X")) {
      status.textContent = "Before publishing, add your business WhatsApp number in script.js (BUSINESS_WHATSAPP_NUMBER).";
      return;
    }
    window.open("https://wa.me/" + BUSINESS_WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    status.textContent = "Your enquiry is ready in WhatsApp. Please press Send there to submit it.";
  });
}

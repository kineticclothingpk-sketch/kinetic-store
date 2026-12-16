// KINETIC demo storefront. Replace the WhatsApp number below before accepting real orders.
const WHATSAPP_NUMBER = ""; // Example format: 923001234567 (country code, no + or spaces)

const products = [
  {id:1,name:"KINETIC CORE HOODIE",category:"unisex",type:"Heavyweight / Oversized",price:6490,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"ESSENTIAL OVERSIZED TEE",category:"men",type:"Cotton / Relaxed fit",price:2490,tag:"NEW",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"MONOCHROME CREWNECK",category:"women",type:"Fleece / Boxy fit",price:4290,tag:"DROP 001",image:"https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"STREET FORM JOGGERS",category:"men",type:"Relaxed / Utility",price:3890,tag:"LIMITED",image:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"EVERYDAY ZIP HOODIE",category:"women",type:"Soft fleece / Relaxed",price:5790,tag:"NEW",image:"https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"KINETIC LOGO TEE",category:"unisex",type:"Cotton / Oversized",price:2190,tag:"CORE",image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"UTILITY CARGO PANTS",category:"men",type:"Street fit / Multi-pocket",price:4990,tag:"DROP 001",image:"https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"RELAXED FIT SWEATSHIRT",category:"women",type:"Midweight / Relaxed",price:4490,tag:"CORE",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85"}
];
let cart = [];
const money = n => "Rs. " + n.toLocaleString("en-PK");
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");

function renderProducts(filter="all"){
  const shown = products.filter(p => filter==="all" || p.category===filter);
  grid.innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.type}</p></div><span class="price">${money(p.price)}</span></div>
      <button class="add-btn" data-add="${p.id}">ADD TO BAG ＋</button>
    </article>`).join("");
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2100);
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++;else cart.push({id,qty:1});
  renderCart();showToast("Added to your bag.");
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);if(!item)return;
  item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  renderCart();
}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("subtotal").textContent=money(total);
  document.getElementById("checkoutTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{
    const p=products.find(p=>p.id===x.id);
    return `<div class="cart-item"><img class="cart-thumb" src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">✕</button></div>`;
  }).join(""):'<p class="empty-cart">Your bag is waiting for something good.</p>';
  document.getElementById("checkoutBtn").disabled=!cart.length;
}
function openCart(){cartDrawer.classList.add("open");cartOverlay.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");cartOverlay.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));
  const qty=e.target.closest("[data-qty]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
  const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));renderCart();}
});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderProducts(btn.dataset.filter);
}));
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>renderProducts(link.dataset.filterLink)));
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
cartOverlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length)return;
  closeCart();document.getElementById("checkoutDialog").showModal();
});
document.getElementById("checkoutClose").addEventListener("click",()=>document.getElementById("checkoutDialog").close());
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length)return;
  const form=new FormData(e.currentTarget);
  const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`;});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const message=`KINETIC ORDER REQUEST\n\nName: ${form.get("name")}\nPhone: ${form.get("phone")}\nAddress: ${form.get("address")}\nPayment: ${form.get("payment")}\n\nITEMS\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nPlease confirm availability and delivery charges.`;
  if(!WHATSAPP_NUMBER){
    navigator.clipboard?.writeText(message).then(()=>showToast("Order copied. Add the store WhatsApp number to enable direct ordering.")).catch(()=>showToast("Please add the store WhatsApp number in app.js."));
    document.getElementById("checkoutDialog").close();return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
  document.getElementById("checkoutDialog").close();
});
renderProducts();renderCart();
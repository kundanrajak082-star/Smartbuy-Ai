const products = [
 {id:1,name:"iPhone 15",brand:"Apple",category:"Phones",price:58999,tag:"SMART PICK",symbol:"15",desc:"A balanced everyday smartphone with a bright display and capable camera.",offers:[["Amazon India","₹58,999"],["Flipkart","₹59,490"],["Meesho","₹60,200"]]},
 {id:2,name:"Galaxy S24 Ultra",brand:"Samsung",category:"Phones",price:109999,tag:"FLAGSHIP",symbol:"S",desc:"A premium Android phone for productivity, photography and creative work.",offers:[["Amazon India","₹1,09,999"],["Flipkart","₹1,11,490"],["Meesho","₹1,12,000"]]},
 {id:3,name:"Nord CE 4 5G",brand:"OnePlus",category:"Phones",price:24999,tag:"VALUE FIND",symbol:"N",desc:"A mid-range phone focused on smooth everyday performance and battery life.",offers:[["Amazon India","₹24,999"],["Flipkart","₹25,490"],["Meesho","₹25,999"]]},
 {id:4,name:"WH-1000XM4",brand:"Sony",category:"Audio",price:19990,tag:"AUDIO",symbol:"♫",desc:"Wireless noise-cancelling headphones designed for focused listening.",offers:[["Amazon India","₹19,990"],["Flipkart","₹20,499"],["Meesho","₹21,100"]]},
 {id:5,name:"Airdopes 141",brand:"boAt",category:"Audio",price:1299,tag:"EVERYDAY",symbol:"◖",desc:"Compact true wireless earbuds for calls, music and daily commutes.",offers:[["Amazon India","₹1,299"],["Flipkart","₹1,349"],["Meesho","₹1,399"]]},
 {id:6,name:"IdeaPad Slim 3",brand:"Lenovo",category:"Computing",price:42990,tag:"WORK READY",symbol:"L",desc:"A practical laptop option for study, office work and everyday computing.",offers:[["Amazon India","₹42,990"],["Flipkart","₹43,490"],["Meesho","₹44,200"]]},
 {id:7,name:"ColorFit Pulse 2 Max",brand:"Noise",category:"Audio",price:1499,tag:"WEARABLE",symbol:"◷",desc:"A smartwatch-style wearable for activity and notification basics.",offers:[["Amazon India","₹1,499"],["Flipkart","₹1,549"],["Meesho","₹1,599"]]},
 {id:8,name:"Daily Collection Air Fryer",brand:"Philips",category:"Home",price:6999,tag:"HOME",symbol:"◉",desc:"A countertop air fryer for quick everyday cooking.",offers:[["Amazon India","₹6,999"],["Flipkart","₹7,199"],["Meesho","₹7,350"]]}
];
const money = n => "₹" + Number(n).toLocaleString("en-IN");
let cart = [];
let activeCategory = "All";
const grid = document.getElementById("product-grid");
function renderProducts(){
 const q = document.getElementById("search-input").value.trim().toLowerCase();
 const filtered = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q));
 grid.innerHTML = filtered.length ? filtered.map(p=>`<article class="product-card"><div class="product-art"><span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span></div><div class="product-info"><span class="product-brand">${p.brand} / ${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><div class="price">${money(p.price)}<small>Demo starting price</small></div><div class="card-actions"><button class="mini-button" data-detail="${p.id}">Details</button><button class="mini-button primary" data-add="${p.id}">Add +</button></div></div></div></article>`).join("") : `<p class="empty-cart">No matching products. Try another search or category.</p>`;
}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2100)}
function updateCart(){document.getElementById("cart-count").textContent=cart.length;document.getElementById("drawer-count").textContent=cart.length;document.getElementById("cart-items").innerHTML=cart.length?cart.map((p,i)=>`<div class="cart-row"><div><strong>${p.name}</strong><small>${p.brand} · ${money(p.price)}</small></div><button class="remove-item" data-remove="${i}">Remove</button></div>`).join(""):`<p class="empty-cart">Your bag is empty. Add a product to start comparing.</p>`;document.getElementById("cart-total").textContent=money(cart.reduce((s,p)=>s+p.price,0))}
function openCart(){document.getElementById("cart-drawer").classList.add("open");document.getElementById("drawer-backdrop").classList.add("show");document.getElementById("cart-drawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cart-drawer").classList.remove("open");document.getElementById("drawer-backdrop").classList.remove("show");document.getElementById("cart-drawer").setAttribute("aria-hidden","true")}
function showDetails(id){const p=products.find(x=>x.id===Number(id));if(!p)return;document.getElementById("modal-content").innerHTML=`<span class="modal-product-category">${p.brand} / ${p.category}</span><h2 id="modal-title">${p.name}</h2><p>${p.desc}</p><div class="modal-price">${money(p.price)} <small style="font:10px var(--font);color:#aaa">demo reference price</small></div><div class="offer-list">${p.offers.map(o=>`<div class="offer"><span>${o[0]}</span><span>${o[1]}</span></div>`).join("")}</div><p class="modal-disclaimer">These are sample comparison values for demonstration only. They are not fetched from marketplaces and may not reflect current offers, availability, taxes or delivery charges.</p><button class="button button-orange" id="modal-add" style="margin-top:20px">Add to bag <span>+</span></button>`;document.getElementById("product-modal").classList.add("show");document.getElementById("modal-add").onclick=()=>{cart.push(p);updateCart();document.getElementById("product-modal").classList.remove("show");showToast(`${p.name} added to your bag`)}} 
function switchView(name){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));window.scrollTo({top:0,behavior:"smooth"})}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){const p=products.find(x=>x.id===Number(add.dataset.add));cart.push(p);updateCart();showToast(`${p.name} added to your bag`)}
 const detail=e.target.closest("[data-detail]");if(detail)showDetails(detail.dataset.detail);
 const remove=e.target.closest("[data-remove]");if(remove){cart.splice(Number(remove.dataset.remove),1);updateCart()}
 const view=e.target.closest("[data-view]");if(view){e.preventDefault();switchView(view.dataset.view)}
 const filter=e.target.closest("[data-category]");if(filter){activeCategory=filter.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===filter));renderProducts()}
});
document.getElementById("search-input").addEventListener("input",renderProducts);
document.getElementById("open-cart").addEventListener("click",openCart);
document.getElementById("close-cart").addEventListener("click",closeCart);
document.getElementById("drawer-backdrop").addEventListener("click",closeCart);
document.getElementById("close-modal").addEventListener("click",()=>document.getElementById("product-modal").classList.remove("show"));
document.getElementById("product-modal").addEventListener("click",e=>{if(e.target.id==="product-modal")e.currentTarget.classList.remove("show")});
document.getElementById("calculate-margin").addEventListener("click",()=>{const price=Number(document.getElementById("sell-price").value)||0,cost=Number(document.getElementById("product-cost").value)||0,fee=Number(document.getElementById("market-fee").value)||0,ship=Number(document.getElementById("ship-cost").value)||0;const margin=price-cost-fee-ship;document.getElementById("margin-value").textContent=money(margin);document.getElementById("margin-percent").textContent=`${price>0?(margin/price*100).toFixed(1):"0.0"}% of selling price · before other taxes/overheads`});
renderProducts();updateCart();
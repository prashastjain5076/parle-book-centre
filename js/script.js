const products = [
  {id:1,name:"School Curriculum Textbooks",category:"School Books",description:"Sample listing for school textbooks across different boards and grade levels.",symbol:"▤"},
  {id:2,name:"Teacher Resource Guides",category:"School Books",description:"Sample listing for teaching resources and classroom support material.",symbol:"▥"},
  {id:3,name:"Academic Reference Books",category:"College & Reference",description:"Sample listing for subject reference and higher-education resources.",symbol:"▧"},
  {id:4,name:"Commerce & Management Texts",category:"College & Reference",description:"Sample listing for commerce, accounts and management studies.",symbol:"▤"},
  {id:5,name:"Engineering & Technical Books",category:"College & Reference",description:"Sample listing for specialised technical and engineering subjects.",symbol:"⌘"},
  {id:6,name:"Competitive Exam Preparation",category:"Competitive Exams",description:"Sample listing for entrance and competitive examination preparation.",symbol:"✎"},
  {id:7,name:"Children's Storybooks",category:"Children's Books",description:"Sample listing for illustrated stories and books for young readers.",symbol:"☆"},
  {id:8,name:"General Knowledge Books",category:"Children's Books",description:"Sample listing for general knowledge and activity-based learning.",symbol:"✦"},
  {id:9,name:"Notebooks & Registers",category:"Stationery",description:"Sample listing for everyday school and office stationery.",symbol:"▤"},
  {id:10,name:"Pens & Writing Supplies",category:"Stationery",description:"Sample listing for pens, pencils and writing essentials.",symbol:"✐"},
  {id:11,name:"School Learning Posters",category:"School Books",description:"Sample listing for educational posters and classroom learning aids.",symbol:"▧"},
  {id:12,name:"Law & Medical Reference",category:"College & Reference",description:"Sample listing for specialised academic reference material.",symbol:"＋"}
];
const grid=document.getElementById("productGrid");
const search=document.getElementById("searchInput");
const filter=document.getElementById("categoryFilter");
const cart=[];
function renderProducts(){
  const term=search.value.trim().toLowerCase();
  const category=filter.value;
  const filtered=products.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.category} ${p.description}`).toLowerCase().includes(term));
  grid.innerHTML=filtered.map(p=>`<article class="product-card"><div class="product-art" aria-hidden="true">${p.symbol}</div><span class="product-tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><button type="button" data-add="${p.id}">Add to enquiry list +</button></article>`).join("");
  document.getElementById("noResults").hidden=filtered.length!==0;
}
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  const box=document.getElementById("cartItems");
  box.innerHTML=cart.length?cart.map(id=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><span>${p.name}<br><small>${p.category}</small></span><button data-remove="${id}" aria-label="Remove ${p.name}">Remove</button></div>`}).join(""):'<p class="empty-cart">Your enquiry list is empty.</p>';
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);if(!cart.includes(id))cart.push(id);updateCart();b.textContent="Added to list ✓";});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;const id=Number(b.dataset.remove);cart.splice(cart.indexOf(id),1);updateCart();});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));btn.classList.add("active");filter.value=btn.dataset.category;renderProducts();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});}));
filter.addEventListener("change",()=>{document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("active",x.dataset.category===filter.value));renderProducts();});
search.addEventListener("input",renderProducts);
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});renderProducts();});
const overlay=document.getElementById("cartOverlay");
function showCart(){overlay.hidden=false;document.body.style.overflow="hidden";}
function hideCart(){overlay.hidden=true;document.body.style.overflow="";}
document.getElementById("openCart").addEventListener("click",showCart);
document.getElementById("closeCart").addEventListener("click",hideCart);
document.getElementById("closeCartBackdrop").addEventListener("click",hideCart);
document.getElementById("sendWhatsApp").addEventListener("click",()=>{
  if(!cart.length){alert("Please add at least one item to your enquiry list.");return;}
  const lines=cart.map(id=>{const p=products.find(x=>x.id===id);return `• ${p.name} (${p.category})`;}).join("\n");
  const message=`Hello Parle Book Centre, I would like to enquire about the following items:\n\n${lines}\n\nPlease confirm availability and pricing. Thank you.`;
  window.open(`https://wa.me/918591418988?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{document.getElementById("mainNav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();

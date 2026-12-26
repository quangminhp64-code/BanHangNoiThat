import{p as l}from"./cart-BxlsV8WM.js";const w=()=>{const a=window.location.pathname;if(a==="/"||a.includes("index.html")||document.getElementById("grid-sale"))return;const c=document.querySelector(".product-grid");if(!c)return;const i=["sofa-mochi","armchair-olly","giuong-comet","giuong-blink","tu-ao-astro","tu-don-astro","tu-dau-giuong","giuong-bond","nem-balance","tu-astro-1m2","tu-vline-v3","tu-don-vline","tu-2-canh","dalumd-living","koster-dining","vline-combo","tu-dau-giuong-scarlet","combo-scarlet","giuong-scarlet-1m6","bo-ban-an-plank"];let e=[];if(i.forEach(t=>{l[t]&&e.push({id:t,...l[t]})}),window.location.pathname.includes("promotions")||window.location.pathname.includes("khuyen-mai"))e=e.filter(t=>t.discount&&t.discount!=="");else if(window.location.pathname.includes("product-detail")){const o=new URLSearchParams(window.location.search).get("id");e=e.filter(n=>n.id!==o).slice(0,4)}c.innerHTML=e.map(t=>{let o=t.discount?`<div class="discount-tag">${t.discount}</div>`:"";!t.discount&&t.tag&&(o=`<div class="discount-tag" style="background-color: #e67e22;">${t.tag}</div>`);let n="";if(t.id==="giuong-comet"||t.id==="giuong-blink"||t.id==="giuong-bond"){let r="12.316.500đ";t.id==="giuong-blink"&&(r="13.591.500đ"),t.id==="giuong-bond"&&(r="12.741.500đ"),n=`
                <div class="price-overlay">
                    <div class="price-left">Chỉ còn<br><strong>${r}</strong></div>
                    <div>Nhập mã nhận ưu đãi<br><strong>TLU26BR15.TS</strong></div>
                </div>`}return`
            <div class="product-card" data-id="${t.id}" style="cursor: pointer;">
                <div class="product-image-wrapper">
                    <img src="${t.mainImg}" alt="${t.title}" class="js-grid-img">
                    ${o}
                    ${n}
                </div>
                <div class="product-info">
                    <h3 class="product-title">${t.title}</h3>
                    <div class="product-pricing">
                        <span class="new-price">${t.currentPrice}</span>
                        ${t.oldPrice?`<span class="old-price">${t.oldPrice}</span>`:""}
                    </div>
                    <div class="product-meta">
                        <div class="stars"></div>
                        <span>Đã bán ${t.soldCount||Math.floor(Math.random()*15)+5}</span>
                    </div>
                </div>
            </div>
        `}).join("")},S=()=>{if(!window.location.pathname.includes("product-detail"))return;const c=new URLSearchParams(window.location.search).get("id"),i=l[c]||l["sofa-mochi"];document.title=`${i.title} - TLU Furniture`;const e=document.querySelector(".breadcrumb .current");e&&(e.innerText=i.title);const t=document.querySelector(".product-detail-section");if(t){const n=t.querySelector(".product-info h1"),r=t.querySelector(".product-sku"),d=t.querySelector(".discount-badge"),p=t.querySelector(".current-price"),h=t.querySelector(".old-price"),f=t.querySelector(".gallery-main img");n&&(n.innerText=i.title),r&&(r.innerHTML=`<span>SKU:</span> ${i.sku||"TLU-"+c.toUpperCase()}`),d&&(d.innerText=i.discount||""),p&&(p.innerText=i.currentPrice),h&&(h.innerText=i.oldPrice||""),f&&(f.src=i.mainImg);const u=t.querySelectorAll(".product-attribute");if(u.length>=2){const s=u[0].querySelector("span");s&&(s.innerText=i.colorName||"Tiêu chuẩn"),u[1].innerHTML=`<strong>Kích thước:</strong> ${i.size||"1m8 x 2m"}`}const b=t.querySelector(".attr-list");if(b){const s=i.materials||["Gỗ tràm tự nhiên kết hợp MDF chuẩn CARB-P2","Vải bọc cao cấp"];b.innerHTML=s.map(m=>`<li>${m}</li>`).join("")}const v=t.querySelector(".gallery-thumbnails");if(v){const s=i.thumbs||[i.mainImg];v.innerHTML=s.map((m,y)=>`<img src="${m}" class="${y===0?"active":""}" alt="Thumb ${y+1}">`).join("")}}const o=document.querySelector(".product-tabs-section");if(o){const n=o.querySelector(".tab-content h3"),r=o.querySelector(".tab-content p"),d=o.querySelector(".tab-content img");n&&(n.innerText=i.descTitle||i.title),r&&(r.innerText=i.descText||"Sản phẩm nội thất tinh tế đạt chuẩn chất lượng xuất khẩu cao cấp."),d&&(d.src=i.descImg||i.mainImg)}},g=()=>{w(),S()};g();window.addEventListener("popstate",()=>{g()});document.addEventListener("click",a=>{const c=a.target.closest(".product-card");if(c&&c.hasAttribute("data-id")){a.preventDefault(),a.stopPropagation();const e=`/product-detail.html?id=${c.getAttribute("data-id")}`;window.location.pathname.includes("product-detail")?(window.history.pushState(null,"",e),g(),window.scrollTo({top:0,behavior:"smooth"})):window.location.href=e}},!0);

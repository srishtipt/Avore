/* ── CART (localStorage) ─────────────────────────── */
var CART={
  KEY:'avore_cart',
  get:function(){try{return JSON.parse(localStorage.getItem(this.KEY))||[];}catch(e){return[];}},
  save:function(c){localStorage.setItem(this.KEY,JSON.stringify(c));this.badge();},
  add:function(prod,size,qty){
    qty=qty||1;var c=this.get();var idx=-1;
    for(var i=0;i<c.length;i++){if(c[i].id===prod.id&&c[i].size===size){idx=i;break;}}
    if(idx>=0){c[idx].quantity+=qty;}
    else{c.push({id:prod.id,name:prod.name,price:prod.price,display:prod.display,img1:prod.img1,size:size,quantity:qty});}
    this.save(c);
  },
  remove:function(id,size){var c=this.get().filter(function(i){return!(i.id===id&&i.size===size);});this.save(c);},
  setQty:function(id,size,q){
    var c=this.get();
    for(var i=0;i<c.length;i++){
      if(c[i].id===id&&c[i].size===size){
        if(q<=0){c.splice(i,1);}else{c[i].quantity=q;}break;
      }
    }
    this.save(c);
  },
  count:function(){return this.get().reduce(function(s,i){return s+i.quantity;},0);},
  total:function(){return this.get().reduce(function(s,i){return s+i.price*i.quantity;},0);},
  badge:function(){
    var n=this.count();
    document.querySelectorAll('.cart-badge').forEach(function(b){b.textContent=n;});
  }
};

/* ── HEADER HTML ─────────────────────────────────── */
function headerHTML(active){
  function cls(p){return active===p?'h-active':'';}
  function catCls(p){return active===p?'cat-active':'';}
  return'<div id="mob-overlay" onclick="closeMob()"></div>'+
'<div id="mob-nav">'+
  '<div class="mob-nav-hd"><span>Menu</span><button onclick="closeMob()">&#x2715;</button></div>'+
  '<a href="index.html">Home</a>'+
  '<a href="all-products.html">All Products</a>'+
  '<a href="winter.html" class="sub">&#8212; Winter</a>'+
  '<a href="bottoms.html" class="sub">&#8212; Bottoms</a>'+
  '<a href="tops.html" class="sub">&#8212; Tops</a>'+
  '<a href="accessories.html" class="sub">&#8212; Accessories</a>'+
  '<a href="cart.html">Cart</a>'+
  '<a href="#">Log In</a>'+
  '<div class="mob-country"><p class="mob-country-lbl">Country/Region</p>'+
  '<a href="#">India &mdash; INR &#8377;</a>'+
  '<a href="#">Australia &mdash; INR &#8377;</a>'+
  '<a href="#">United Kingdom &mdash; INR &#8377;</a>'+
  '<a href="#">United States &mdash; INR &#8377;</a></div>'+
'</div>'+
'<div id="cart-overlay" onclick="closeDrawer()"></div>'+
'<div id="cart-drawer">'+
  '<div class="cart-hd"><h2>Your Cart</h2><button onclick="closeDrawer()">&#x2715;</button></div>'+
  '<div class="cart-scroll" id="drawerScroll"></div>'+
  '<div class="cart-also">'+
    '<h3>People Also Buy</h3>'+
    '<div class="cart-also-row">'+
      '<div class="cart-mini" onclick="location.href=\'product.html?id=1\'"><img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=80&q=70" alt=""><span>Thriller Jacket</span></div>'+
      '<div class="cart-mini" onclick="location.href=\'product.html?id=41\'"><img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=80&q=70" alt=""><span>Smooth Criminal</span></div>'+
      '<div class="cart-mini" onclick="location.href=\'product.html?id=2\'"><img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=80&q=70" alt=""><span>Beat It Jacket</span></div>'+
      '<div class="cart-mini" onclick="location.href=\'product.html?id=3\'"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=80&q=70" alt=""><span>Bad Tour</span></div>'+
      '<div class="cart-mini" onclick="location.href=\'product.html?id=62\'"><img src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=80&q=70" alt=""><span>Silver Glove</span></div>'+
    '</div>'+
  '</div>'+
  '<div class="cart-ft">'+
    '<div class="cart-total-row"><span>Estimated Total</span><span id="drawerTotal">Rs. 0.00</span></div>'+
    '<p class="cart-ship-note">Taxes, discounts and shipping calculated at checkout.</p>'+
    '<button class="cart-checkout-btn" onclick="location.href=\'cart.html\'">View Cart &amp; Checkout</button>'+
    '<p class="cart-disc-note">LIMITED DISCOUNT AT CHECKOUT</p>'+
  '</div>'+
'</div>'+
'<header>'+
  '<div class="header-inner">'+
    '<div class="header-left">'+
      '<button class="hamburger" onclick="openMob()">&#9776;</button>'+
      '<nav class="h-nav">'+
        '<a href="index.html" class="'+cls('index')+'">Home</a>'+
        '<div class="dd-wrap">'+
          '<a href="all-products.html" class="'+cls('all')+'">All Products <span class="dd-arrow">&#9660;</span></a>'+
          '<div class="h-dropdown">'+
            '<a href="all-products.html">All</a>'+
            '<a href="winter.html">Winter</a>'+
            '<a href="bottoms.html">Bottoms</a>'+
            '<a href="tops.html">Tops</a>'+
            '<a href="accessories.html">Accessories</a>'+
          '</div>'+
        '</div>'+
      '</nav>'+
    '</div>'+
    '<div class="header-logo"><a href="index.html">AVOR\u00c9</a></div>'+
    '<div class="header-right">'+
      '<div class="cw">India | INR &#8377;'+
        '<div class="h-dropdown" style="left:auto;right:0">'+
          '<a href="#">Australia &mdash; INR &#8377;</a>'+
          '<a href="#">India &mdash; INR &#8377;</a>'+
          '<a href="#">United Kingdom &mdash; INR &#8377;</a>'+
          '<a href="#">United States &mdash; INR &#8377;</a>'+
        '</div>'+
      '</div>'+
      '<button class="icon-btn" title="Search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>'+
      '<a href="#" class="icon-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></a>'+
      '<button class="icon-btn" onclick="openDrawer()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg> Cart <span class="cart-badge">0</span></button>'+
    '</div>'+
  '</div>'+
  '<nav class="cat-nav"><ul>'+
    '<li><a href="all-products.html" class="'+catCls('all')+'">View All</a></li>'+
    '<li><a href="winter.html" class="'+catCls('winter')+'">Winter</a></li>'+
    '<li><a href="bottoms.html" class="'+catCls('bottoms')+'">Bottoms</a></li>'+
    '<li><a href="tops.html" class="'+catCls('tops')+'">Tops</a></li>'+
    '<li><a href="accessories.html" class="'+catCls('accessories')+'">Accessories</a></li>'+
  '</ul></nav>'+
'</header>';
}

/* ── FOOTER HTML ─────────────────────────────────── */
var footerHTML='<footer>'+
  '<div class="footer-cols">'+
    '<div class="footer-col"><h3>Help</h3><ul>'+
      '<li><a href="#">Exchange, Returns &amp; Cancellation Policy</a></li>'+
      '<li><a href="#">Shipping</a></li>'+
      '<li><a href="#">Terms</a></li>'+
      '<li><a href="#">Track Your Order</a></li>'+
    '</ul></div>'+
    '<div class="footer-col"><h3>Company</h3><ul>'+
      '<li><a href="#">Get Hired</a></li>'+
      '<li><a href="#">Contact Us</a></li>'+
    '</ul></div>'+
    '<div class="footer-col"><h3>Follow</h3>'+
      '<a href="https://www.instagram.com/" target="_blank" class="footer-ig">Instagram</a>'+
    '</div>'+
  '</div>'+
  '<div class="footer-bot">'+
    '<p class="footer-copy">&copy; 2026, <a href="index.html">AVOR\u00c9</a></p>'+
    '<a href="#" class="footer-connect">Connect</a>'+
    '<div class="footer-cs">India | INR &#8377;<div class="h-dropdown" style="bottom:100%;top:auto;left:auto;right:0">'+
      '<a href="#">Australia &mdash; INR &#8377;</a>'+
      '<a href="#">India &mdash; INR &#8377;</a>'+
      '<a href="#">United Kingdom &mdash; INR &#8377;</a>'+
      '<a href="#">United States &mdash; INR &#8377;</a>'+
    '</div></div>'+
    '<a href="https://www.instagram.com/" target="_blank" class="footer-ig-lnk">Instagram</a>'+
  '</div>'+
'</footer>';

var shippingHTML='<div class="shipping-bar"><div class="shipping-inner">'+
  '<span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span>'+
  '<span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span>'+
  '<span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span>'+
  '<span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span><span>SHIPPING GLOBALLY</span>'+
'</div></div>';

/* ── CARD HTML ───────────────────────────────────── */
function cardHTML(p){
  return'<a class="product-card" href="product.html?id='+p.id+'">'+
    '<div class="card-media">'+
      '<img class="card-img-a" src="'+p.img1+'" alt="'+p.name+'" loading="lazy">'+
      (p.img2?'<img class="card-img-b" src="'+p.img2+'" alt="'+p.name+'" loading="lazy">':'')+
    '</div>'+
    '<div class="card-info">'+
      '<span class="card-reg">Regular price</span>'+
      '<h3 class="card-name">'+p.name+'</h3>'+
      '<div class="card-price">'+
        (p.origDisplay?'<span class="card-orig">'+p.origDisplay+'</span>':'')+
        '<span class="card-sale">'+p.display+'</span>'+
      '</div>'+
      (p.soldOut?'<span class="card-sold-tag">Sold out</span>':'')+
    '</div>'+
  '</a>';
}

function renderGrid(id,arr){
  var el=document.getElementById(id);
  if(el)el.innerHTML=arr.map(cardHTML).join('');
}

/* ── DRAWER ──────────────────────────────────────── */
function openDrawer(){
  renderDrawer();
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeDrawer(){
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.body.style.overflow='';
}
function renderDrawer(){
  var items=CART.get();
  var sc=document.getElementById('drawerScroll');
  if(!sc)return;
  var tot=document.getElementById('drawerTotal');
  if(items.length===0){
    sc.innerHTML='<div class="cart-empty-state">'+
      '<p>Your cart is empty</p>'+
      '<a href="all-products.html">Continue shopping</a>'+
      '<p style="font-size:10px;color:#aaa;letter-spacing:.05em;text-transform:uppercase">Have an account? <a href="#" style="color:#000;text-decoration:underline">Log in</a> to check out faster.</p>'+
    '</div>';
    if(tot)tot.textContent='Rs. 0.00';
  }else{
    sc.innerHTML='<div class="cart-items-list">'+items.map(function(it){
      return'<div class="cart-item">'+
        '<div class="cart-item-img"><img src="'+it.img1+'" alt="'+it.name+'"></div>'+
        '<div class="cart-item-details">'+
          '<p class="cart-item-name">'+it.name+'</p>'+
          '<p class="cart-item-size">Size: '+it.size+'</p>'+
          '<p class="cart-item-price">'+it.display+'</p>'+
          '<div class="cart-qty-row">'+
            '<button class="qty-btn" onclick="drawerQty('+it.id+',\''+it.size+'\','+(it.quantity-1)+')">&#8722;</button>'+
            '<span class="qty-num">'+it.quantity+'</span>'+
            '<button class="qty-btn" onclick="drawerQty('+it.id+',\''+it.size+'\','+(it.quantity+1)+')">+</button>'+
            '<button class="cart-remove-btn" onclick="drawerRemove('+it.id+',\''+it.size+'\')">Remove</button>'+
          '</div>'+
        '</div>'+
      '</div>';
    }).join('')+'</div>';
    var t=CART.total();
    if(tot)tot.textContent='Rs. '+t.toLocaleString('en-IN')+'.00';
  }
}
function drawerQty(id,size,q){CART.setQty(id,size,q);renderDrawer();}
function drawerRemove(id,size){CART.remove(id,size);renderDrawer();}

/* ── MOB NAV ─────────────────────────────────────── */
function openMob(){
  document.getElementById('mob-overlay').classList.add('open');
  document.getElementById('mob-nav').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMob(){
  document.getElementById('mob-overlay').classList.remove('open');
  document.getElementById('mob-nav').classList.remove('open');
  document.body.style.overflow='';
}

/* ── FAQ ─────────────────────────────────────────── */
function initFaq(){
  document.querySelectorAll('.faq-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.faq-item');
      var panel=item.querySelector('.faq-panel');
      var open=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i){
        i.classList.remove('open');i.querySelector('.faq-panel').style.maxHeight='0';
      });
      if(!open){item.classList.add('open');panel.style.maxHeight=panel.scrollHeight+'px';}
    });
  });
}

/* ── ACCORDION (product page) ─────────────────────── */
function initAccordion(){
  document.querySelectorAll('.acc-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.acc-item');
      var panel=item.querySelector('.acc-panel');
      var open=item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(function(i){
        i.classList.remove('open');i.querySelector('.acc-panel').style.maxHeight='0';
      });
      if(!open){item.classList.add('open');panel.style.maxHeight=panel.scrollHeight+'px';}
    });
  });
}

/* ── CAROUSEL ────────────────────────────────────── */
function initCarousel(scrollId,prevId,nextId,pagId){
  var sc=document.getElementById(scrollId);
  if(!sc)return;
  var prev=document.getElementById(prevId);
  var next=document.getElementById(nextId);
  var pag=document.getElementById(pagId);
  var cards=sc.querySelectorAll('.product-card');
  var total=cards.length;
  var cur=0;var isDown=false;var sx=0;var ssl=0;
  function cw(){return cards[0]?cards[0].offsetWidth:0;}
  function upd(){if(pag)pag.textContent=(cur+1)+' / of '+total;}
  function go(n){cur=Math.max(0,Math.min(n,total-1));sc.scrollTo({left:cur*cw(),behavior:'smooth'});upd();}
  if(prev)prev.onclick=function(){go(cur-1);};
  if(next)next.onclick=function(){go(cur+1);};
  sc.addEventListener('scroll',function(){var w=cw();if(w>0)cur=Math.round(sc.scrollLeft/w);upd();});
  sc.addEventListener('mousedown',function(e){isDown=true;sx=e.pageX;ssl=sc.scrollLeft;sc.classList.add('grabbing');});
  document.addEventListener('mouseup',function(){isDown=false;sc.classList.remove('grabbing');});
  document.addEventListener('mousemove',function(e){if(!isDown)return;e.preventDefault();sc.scrollLeft=ssl-(e.pageX-sx)*1.4;});
  sc.addEventListener('touchstart',function(e){sx=e.touches[0].pageX;ssl=sc.scrollLeft;},{passive:true});
  sc.addEventListener('touchmove',function(e){sc.scrollLeft=ssl-(e.touches[0].pageX-sx)*1.2;},{passive:true});
  upd();
}

/* ── INJECT HEADER / FOOTER ──────────────────────── */
function injectPage(active){
  var hi=document.getElementById('hi');
  var fi=document.getElementById('fi');
  var si=document.getElementById('si');
  if(hi)hi.innerHTML=headerHTML(active);
  if(fi)fi.innerHTML=footerHTML;
  if(si)si.innerHTML=shippingHTML;
  CART.badge();
}
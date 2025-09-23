(function(){
  const STORAGE_KEYS = {
    THEME: 'lg_theme',
    CART: 'lg_cart'
  };

  const phonePrimary = '2250757727970';
  const phoneSecondary = '2250779887697';

  function getTheme(){
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  }
  function setTheme(theme){
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function formatFCFA(amount){
    try{
      return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'XOF',currencyDisplay:'code'}).format(amount).replace('XOF','FCFA');
    }catch(e){
      return amount.toLocaleString('fr-FR')+ ' FCFA';
    }
  }

  function loadCart(){
    try{ return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)||'[]'); }catch{ return []; }
  }
  function saveCart(cart){
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartCount(cart);
  }
  function updateCartCount(cart){
    const count = cart.reduce((s,i)=>s+i.qty,0);
    const el = document.getElementById('cartCount');
    if(el) el.textContent = String(count);
  }

  const products = [
    {id:'bic-bleu', title:'Stylo BIC Bleu', price:3500, image:'images/BIC-BLEU.jpg', category:'scolaire'},
    {id:'bic-vert', title:'Stylo BIC Vert', price:3500, image:'images/BIC-VERT.jpg', category:'scolaire'},
    {id:'cahier-priv', title:'Cahier Privilege', price:500, image:'images/cahier-priv.jpeg', category:'scolaire'},
    {id:'calculatrice-casio', title:'Calculatrice Casio', price:6000, image:'images/CASIOOO.jpg', category:'scolaire'},
    {id:'set-geo', title:'Trousse Géométrie', price:1000, image:'images/geometrie.jpg', category:'scolaire'},
    {id:'crayon-hb', title:'Crayon HB', price:100, image:'images/HB.jpg', category:'scolaire'},
    {id:'polypro', title:'Cahier Conquerant', price:800, image:'images/polypro.jpeg', category:'scolaire'},
    {id:'polypro-acipac', title:'Cahier Polypro 100p', price:1300, image:'images/polypro-acipac.jpeg', category:'scolaire'},
    {id:'polypro-acipac', title:'Cahier Polypro 200p', price:2500, image:'images/polypro-acipac.jpeg', category:'scolaire'},
    {id:'polypro-acipac', title:'Cahier Polypro 300p', price:4500, image:'images/polypro-acipac.jpeg', category:'scolaire'},
    {id:'chemise-arabat', title:'Chemise à rabat', price:2500, image:'images/chemisearabat.jpg', category:'scolaire'},
    {id:'film-etirable', title:'Film Étirable 20m', price:16000, image:'images/FILMETIRABLE.jpg', category:'maison'},
    {id:'film-etirable', title:'Film Étirable 30m', price:19000, image:'images/FILMETIRABLE.jpg', category:'maison'},
    {id:'film-etirable', title:'Film Étirable 50m', price:25000, image:'images/FILMETIRABLE.jpg', category:'maison'},
    {id:'serviette-table', title:'Serviettes de table', price:1000, image:'images/serviette-de-table.jpg', category:'maison'},
    {id:'sac-poubelle', title:'Sacs poubelle 30L', price:3500, image:'images/SACPOUBELLE.jpg', category:'maison'},
    {id:'sac-poubelle', title:'Sacs poubelle 50L', price:5000, image:'images/SACPOUBELLE.jpg', category:'maison'},
    {id:'sac-poubelle', title:'Sacs poubelle 100L', price:8000, image:'images/SACPOUBELLE.jpg', category:'maison'},
    {id:'papier-confort', title:'Lotus Confort', price:12000, image:'images/CONFORTLOTUS.jpg', category:'maison'},
    {id:'sanitex', title:'Sanitex bar', price:12000, image:'images/sanitex-bar.jpg', category:'maison'},
    {id:'gobelet-rouge', title:'Red cup', price:1250, image:'images/red-cup.jpg', category:'maison'},
    {id:'vallada', title:'Bic Vallada', price:5000, image:'images/VALLADA.jpg', category:'scolaire'},
    {id:'vive', title:'Mouchoir Vive', price:900, image:'images/vive.jpg', category:'maison'},
    {id:'lisse', title:'PH Lisse', price:11500, image:'images/LISSE.jpg', category:'maison'},
    {id:'papyrus', title:'Essuie-tout Papyrus', price:7500, image:'images/PAPYRUS.jpg', category:'maison'},
    {id:'alu10', title:'Papier alu 10m', price:850, image:'images/alu10.webp', category:'maison'},
    {id:'alu30', title:'Papier alu 30m', price:1200, image:'images/alu30.webp', category:'maison'},
    {id:'alu50', title:'Papier alu 50m', price:2250, image:'images/alu5o.jpg', category:'maison'},
    {id:'marimar', title:'PH Marimar', price:8000, image:'images/marimar.jpg', category:'maison'},
    {id:'craie-blanche', title:'Craie Robercolors blanche', price:1300, image:'images/craie-blanche.jpg', category:'scolaire'},
    {id:'craie-couleur', title:'Craie Robercolors couleur', price:2500, image:'images/craie-couleur.jpg', category:'scolaire'},
    {id:'giotto', title:'Colle Giotto', price:1500, image:'images/giotto.jpg', category:'scolaire'},
    {id:'colle-giotto', title:'Gouache Giotto', price:2000, image:'images/colle-transpa-giotto.jpg', category:'scolaire'},
    {id:'otantik', title:'RAM Authentik', price:12000, image:'images/otantik.jpg', category:'scolaire'},
    // Images additionnelles détectées dans le dossier images
  ];

  function findProduct(id){ return products.find(p=>p.id===id); }

  function addToCart(id, qty){
    const cart = loadCart();
    const existing = cart.find(i=>i.id===id);
    if(existing){ existing.qty += qty; } else { cart.push({id, qty}); }
    saveCart(cart);
  }
  function removeFromCart(id){
    const cart = loadCart().filter(i=>i.id!==id);
    saveCart(cart);
  }
  function setQty(id, qty){
    const cart = loadCart();
    const item = cart.find(i=>i.id===id);
    if(item){ item.qty = Math.max(1, qty); }
    saveCart(cart);
  }

  function renderProducts(container, list){
    if(!container) return;
    const frag = document.createDocumentFragment();
    list.forEach(p=>{
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <h3 class="product-title">${p.title}</h3>
        <div class="price">${formatFCFA(p.price)}</div>
        <div class="card-actions">
          <div class="qty">
            <button type="button" data-act="dec">-</button>
            <span data-role="q">1</span>
            <button type="button" data-act="inc">+</button>
          </div>
          <button class="btn btn-outline" data-act="wa">Commander</button>
          <button class="btn" data-act="add">Ajouter</button>
        </div>
      `;
      let q = 1;
      const qEl = card.querySelector('[data-role="q"]');
      card.querySelector('[data-act="dec"]').addEventListener('click',()=>{ q=Math.max(1,q-1); qEl.textContent=String(q); });
      card.querySelector('[data-act="inc"]').addEventListener('click',()=>{ q=q+1; qEl.textContent=String(q); });
      card.querySelector('[data-act="add"]').addEventListener('click',()=>{ addToCart(p.id, q); alert('Ajouté au panier'); });
      card.querySelector('[data-act="wa"]').addEventListener('click',()=>{
        const msg = encodeURIComponent(`Bonjour, je souhaite commander: ${p.title} x${q} — Total: ${formatFCFA(p.price*q)}\nAdresse: ...\nNom: ...\nTéléphone: ...`);
        window.open(`https://wa.me/${phonePrimary}?text=${msg}`,'_blank');
      });
      frag.appendChild(card);
    });
    container.appendChild(frag);
  }

  function renderCart(container){
    const cart = loadCart();
    updateCartCount(cart);
    if(!container) return;
    if(cart.length===0){ container.innerHTML = '<p>Votre panier est vide.</p>'; return; }
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item=>{
      const p = findProduct(item.id); if(!p) return;
      const line = p.price*item.qty; total += line;
      const row = document.createElement('div');
      row.className='cart-item';
      row.innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <div>
          <h4>${p.title}</h4>
          <div class="muted">${formatFCFA(p.price)} x ${item.qty} = ${formatFCFA(line)}</div>
          <div class="qty">
            <button type="button" data-act="dec">-</button>
            <span data-role="q">${item.qty}</span>
            <button type="button" data-act="inc">+</button>
          </div>
        </div>
        <div>
          <button class="btn btn-outline" data-act="rm">Retirer</button>
        </div>`;
      const qEl = row.querySelector('[data-role="q"]');
      row.querySelector('[data-act="dec"]').addEventListener('click',()=>{ const n=Math.max(1,item.qty-1); item.qty=n; qEl.textContent=String(n); setQty(item.id,n); renderCart(container); });
      row.querySelector('[data-act="inc"]').addEventListener('click',()=>{ const n=item.qty+1; item.qty=n; qEl.textContent=String(n); setQty(item.id,n); renderCart(container); });
      row.querySelector('[data-act="rm"]').addEventListener('click',()=>{ removeFromCart(item.id); renderCart(container); });
      container.appendChild(row);
    });
    const summary = document.createElement('div');
    summary.className='cart-summary';
    summary.innerHTML = `<strong>Total</strong><div>${formatFCFA(total)}</div>`;
    container.appendChild(summary);

    const orderProducts = document.getElementById('orderProducts');
    if(orderProducts){
      const names = cart.map(i=>{ const p=findProduct(i.id); return p? `${p.title} x${i.qty}`:''; }).filter(Boolean).join(', ');
      orderProducts.value = names;
    }
  }

  function setupCheckout(formId){
    const form = document.getElementById(formId);
    if(!form) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const productsLine = document.getElementById('orderProducts').value.trim();
      const name = document.getElementById('customerName').value.trim();
      const address = document.getElementById('customerAddress').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      if(!productsLine || !name || !address || !phone){ alert('Veuillez compléter tous les champs.'); return; }
      const cart = loadCart();
      const total = cart.reduce((s,i)=>{ const p=findProduct(i.id); return s + (p?p.price*i.qty:0); },0);
      const details = cart.map(i=>{ const p=findProduct(i.id); return p? `${p.title} x${i.qty}`:'';}).filter(Boolean).join(', ');
      const text = encodeURIComponent(`Nouvelle commande - Librairie Générale\nClient: ${name}\nTéléphone: ${phone}\nAdresse: ${address}\nProduits: ${productsLine || details}\nTotal estimé: ${formatFCFA(total)}\nMerci.`);
      const url = `https://wa.me/${phonePrimary}?text=${text}`;
      window.open(url,'_blank');
    });
  }

  function initPage(){
    setTheme(getTheme());
    const toggle = document.getElementById('themeToggle');
    if(toggle){ toggle.addEventListener('click', ()=>{ const t=getTheme()==='light'?'dark':'light'; setTheme(t); }); }
    const y = document.getElementById('year'); if(y) y.textContent = String(new Date().getFullYear());
    updateCartCount(loadCart());
  }

  window.LG = {
    initPage,
    products,
    renderProducts,
    renderCart,
    setupCheckout,
    formatFCFA
  };
})();

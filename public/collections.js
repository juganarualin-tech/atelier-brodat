 'use strict';
(() => {
 const params=new URLSearchParams(location.search);
 const old=document.getElementById('categoryPage')||document.getElementById('productPage');
 if(!old)return;
 const id=params.get('categorie')||params.get('id');
 if(categories.some(c=>c.id===id)){
 const q=new URLSearchParams({model:id});const t=params.get('tehnica');if(['Broderie','Serigrafie'].includes(t))q.set('tehnica',t);
 location.replace('personalizare.html?'+q);
 }else location.replace('produse.html');
})();

'use strict';
(function(){
  const views=[...document.querySelectorAll('[data-pro-view]')];
  const tabs=[...document.querySelectorAll('.pro-bottom [data-pro-open]')];
  function open(id){
    if(!views.some(v=>v.id===id))return;
    for(const view of views)view.hidden=view.id!==id;
    for(const tab of tabs){
      const current=tab.dataset.proOpen===id;
      tab.classList.toggle('active',current);
      if(current)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
    }
    window.scrollTo(0,0);
  }
  for(const el of document.querySelectorAll('[data-pro-open]'))el.addEventListener('click',()=>open(el.dataset.proOpen));
  document.getElementById('settingsTop').addEventListener('click',()=>open('settings'));
})();

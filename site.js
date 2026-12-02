'use strict';
(()=>{
let current='all';const search=document.querySelector('#search'),cards=[...document.querySelectorAll('.module')],count=document.querySelector('#resultCount'),empty=document.querySelector('#empty');
function filter(){const q=search.value.trim().toLocaleLowerCase('ru');let visible=0,ready=0;cards.forEach(c=>{const show=(current==='all'||c.dataset.status===current)&&((c.dataset.search+' '+c.textContent).toLocaleLowerCase('ru').includes(q));c.hidden=!show;if(show){visible++;if(c.dataset.status==='ready')ready++;}});count.textContent=`Показано: ${visible} · доступно: ${ready}`;empty.hidden=visible>0;}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});filter();}));search.addEventListener('input',filter);
const tabs=[...document.querySelectorAll('[data-tab]')];
function activate(tab){tabs.forEach(b=>{const on=b===tab;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;const panel=document.querySelector('#panel-'+b.dataset.tab);panel.hidden=!on;const iframe=panel.querySelector('iframe');if(iframe){if(on&&!iframe.hasAttribute('src'))iframe.src=iframe.dataset.src;else if(!on&&iframe.hasAttribute('src'))iframe.removeAttribute('src');}});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();activate(tabs[next]);tabs[next].focus();}});});
})();

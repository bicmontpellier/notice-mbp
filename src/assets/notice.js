(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s)};

  /* Captures : agrandir */
  var loupe=$("#loupe");
  if(loupe){
    var gi=$("img",loupe),gp=$("p",loupe);
    document.addEventListener("click",function(e){
      var b=e.target.closest(".zoom");
      if(b){var im=$("img",b);gi.src=im.currentSrc||im.src;gi.alt=im.alt;var fc=b.parentNode.querySelector("figcaption");gp.textContent=fc?fc.textContent.trim():"";loupe.showModal();return}
      if(loupe.open&&e.target.closest("#loupe"))loupe.close();
    });
  }

  /* Recherche */
  var q=$("#q"),box=$("#resultats"),cfg=window.NOTICE||{},idx=null,charge=null;
  var norm=function(s){return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’]/g,"'")};
  function charger(){
    if(charge)return charge;
    charge=(cfg.donnees?Promise.resolve(cfg.donnees):fetch(cfg.index).then(function(r){return r.json()})).then(function(d){
      idx=d.map(function(e){return {e:e,t:norm(e.t),c:norm(e.c),x:norm(e.x)}});
    },function(){charge=null});
    return charge;
  }
  function surligne(el,txt,mots){
    var n=norm(txt),i=0,best;
    while(i<txt.length){
      best=-1;var bl=0;
      mots.forEach(function(m){var p=n.indexOf(m,i);if(p>-1&&(best<0||p<best)){best=p;bl=m.length}});
      if(best<0||n.length!==txt.length)break;
      el.append(txt.slice(i,best));var k=document.createElement("mark");k.textContent=txt.slice(best,best+bl);el.append(k);i=best+bl;
    }
    el.append(txt.slice(i));
  }
  function chercher(){
    var v=norm(q.value.trim());
    if(v.length<2){box.hidden=true;return}
    charger().then(function(){
      if(!idx)return;
      var mots=v.split(/\s+/);
      var res=idx.map(function(o){
        var s=0,ok=mots.every(function(m){
          var a=o.t.indexOf(m)>-1,b=o.c.indexOf(m)>-1,c=o.x.indexOf(m)>-1;
          s+=(a?6:0)+(b?3:0)+(c?1:0);return a||b||c});
        if(ok&&o.x.indexOf(v)>-1)s+=2;
        return {o:o,s:ok?s:0}}).filter(function(r){return r.s}).sort(function(a,b){return b.s-a.s}).slice(0,12);
      box.textContent="";
      if(!res.length){var p=document.createElement("p");p.textContent="Aucun passage ne correspond à « "+q.value.trim()+" ».";box.append(p)}
      res.forEach(function(r){
        var e=r.o.e,a=document.createElement("a"),b=document.createElement("b"),s=document.createElement("small");
        a.href=cfg.lien?cfg.lien(e.u):cfg.racine+e.u;
        surligne(b,e.t,mots);a.append(b);
        if(e.c!==e.t){a.append(" · "+e.c)}
        var p=-1;mots.some(function(m){p=r.o.x.indexOf(m);return p>-1});
        var d=Math.max(0,p-50);if(d){d=e.x.indexOf(" ",d)+1}
        var f=e.x.length>d+150?e.x.lastIndexOf(" ",d+150):e.x.length;
        surligne(s,(d?"… ":"")+e.x.slice(d,f)+(f<e.x.length?" …":""),mots);
        a.append(s);box.append(a)});
      box.hidden=false;
    });
  }
  if(q){
    q.addEventListener("focus",charger);
    q.addEventListener("input",chercher);
    q.addEventListener("keydown",function(e){
      var a=box.querySelector("a");
      if(e.key==="Escape"){box.hidden=true}
      if(e.key==="Enter"&&a&&!box.hidden){e.preventDefault();a.click()}
      if(e.key==="ArrowDown"&&a&&!box.hidden){e.preventDefault();a.focus()}
    });
    box.addEventListener("keydown",function(e){
      var t=document.activeElement;
      if(e.key==="ArrowDown"&&t.nextElementSibling){e.preventDefault();t.nextElementSibling.focus()}
      if(e.key==="ArrowUp"){e.preventDefault();(t.previousElementSibling||q).focus()}
      if(e.key==="Escape"){box.hidden=true;q.focus()}
    });
    box.addEventListener("click",function(e){if(e.target.closest("a"))box.hidden=true});
    document.addEventListener("click",function(e){if(!e.target.closest(".cherche"))box.hidden=true});
  }
})();

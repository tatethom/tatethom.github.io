(() => {
 const root=document.documentElement;
 try {const theme=localStorage.getItem("portfolio-theme");if(theme)root.dataset.theme=theme;}catch(e){}
 const btn=document.querySelector(".theme");
 const update=()=>{if(btn){btn.textContent=root.dataset.theme==="light"?"Dark mode":"Light mode";btn.setAttribute("aria-label",btn.textContent);}};
 update();
 btn?.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("portfolio-theme",root.dataset.theme);}catch(e){}update();});
 const dialog=document.querySelector("dialog");
 if(dialog){const big=dialog.querySelector("img"),cap=dialog.querySelector(".dialog-caption");
  const open=img=>{big.src=img.src;big.alt=img.alt;cap.textContent=img.alt;dialog.showModal();};
  document.querySelectorAll(".zoomable").forEach(img=>{img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label","Enlarge "+img.alt);img.addEventListener("click",()=>open(img));img.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(img);}});});
  dialog.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 }
})();

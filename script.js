function toggleMenu(){
  const nav=document.getElementById("navMenu");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}
document.querySelectorAll("#navMenu a").forEach(link=>{
  link.addEventListener("click",()=>{ if(window.innerWidth<=900) document.getElementById("navMenu").style.display="none"; });
});

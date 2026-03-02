// smooth scroll button
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({
    behavior:"smooth"
  });
}
function openModal(src){
document.getElementById("modal").style.display="flex";
document.getElementById("modalImg").src=src;
}

function closeModal(){
document.getElementById("modal").style.display="none";
}


// reveal animation on scroll
function reveal(){
  const reveals=document.querySelectorAll(".reveal");

  reveals.forEach(el=>{
    const windowHeight=window.innerHeight;
    const elementTop=el.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();
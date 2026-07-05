const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const overlay = document.querySelector(".overlay");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

    overlay.classList.toggle("active");

});

overlay.addEventListener("click",()=>{

    navLinks.classList.remove("active");

    overlay.classList.remove("active");

});
window.addEventListener("scroll",()=>{

    const header=document.querySelector("header");

    if(window.scrollY>50){

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.3)";

    }

    else{

        header.style.boxShadow="none";

    }

});
window.addEventListener("scroll",()=>{

    const scrollTop=window.scrollY;

    const height=document.documentElement.scrollHeight-window.innerHeight;

    const progress=(scrollTop/height)*100;

    document.querySelector(".progress-bar").style.width=progress+"%";

});
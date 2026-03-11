
let mobileNavBar=document.querySelector(".navBarMobileBtn");
let headerSection=document.querySelector(".headerSection");

let toggleNavbar = ()=>{

    headerSection.classList.toggle("active");
}

mobileNavBar.addEventListener("click", () => toggleNavbar());


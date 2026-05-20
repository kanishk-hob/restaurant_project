import { homePage } from "./homePage.js";
import { menuPage } from "./menuPage.js";
import { contactPage } from "./contactUS.js";

//buttons from my template file
const homeBtn=document.getElementById("home-btn");
const menuBtn=document.getElementById("menu-btn");
const contactBtn=document.getElementById("contact-btn");

//homeBtn EventListener
homeBtn.addEventListener("click",function(){
    homePage();
});

//menuBtn El
menuBtn.addEventListener("click",function(){
    menuPage();
});

//contactBtn
contactBtn.addEventListener("click", function(){
    contactPage();
});


homePage();
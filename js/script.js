"use strict"
import { formElement  } from "./formelement.js";
const {
emailElement,
verfactionText,
loginForm
} = formElement;
let loginStatus=0;
loginForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
 console.log("dsada",loginStatus,emailElement,verfactionText,loginForm);
    
    if (loginStatus==0){
        loginStatus++;
    }else{
        loginStatus=0;
    }
    console.log("dsada",loginStatus,emailElement,verfactionText,loginForm);
})

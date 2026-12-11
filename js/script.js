"use strict"
import { emailFormElementtObj  , formVerfactionObj} from "./formelement.js";

let loginStatus=0;

const formOperation =(elementAdd,elementRmove)=>{
    console.log(elementAdd);
    const className="d-none"
    elementAdd.classList.add(className);
    elementRmove.classList.remove(className);

}

const {
    emailElementText,
    emailFormElement
} = emailFormElementtObj;

const {
    verifactionFormEl,
    verifactionElementText
} = formVerfactionObj;


emailFormElement.addEventListener("submit",async(e)=>{
    
    e.preventDefault();

    
    try {
        const res
        
    } catch (error) {
        
    }
    
})

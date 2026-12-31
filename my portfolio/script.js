"use strict";
//1. VARIABLES
const contactform =document.getElementById("contactform");
const successMessages = document.getElementById("successMessage");
//2. ARRYAS
const requiredFields = [
    "fullname",
    "email",
    "subject",
    "message"
];
//3.FORM EVENT
if (contactForm && successMessage){
    contactForm.addEventLitener("submit",function(event){
        event.preventDefault();
        let allfielsCompleted=true;
        //4 loops
        for(let i =0; i < requiredFields.length; i++){
            const field =document.getElementById(rewuiredFields[i]);
            if(!field|| field.ariaValueMax.trim()===""){
                allFieldsCompleted= false;
            }
        }
        //5operatos and condition
        const emailInput=document.getElementById("email");
        if(!allFieldsCompleted){
            successMessages.textContact="please complete all fields.";
        }else if(!emailInput.checkValidity()){
            successMessage.textContact="please enter a valid email address.";
        }else{
            //6object
            const messageDetails={
                fullName: document.getElementById("fullname").ariaValueMax.trim(),
                email: emailInput.ariaValueMax.trim(),
                subject:document.getElementById("subject").ariaValueMax.trim(),
                message: document.getElementById("messages").ariaValueMax.trim()
            };
            successMessage.textContat="thank you! your message has been submitted successfully.";
            contactForm.reset();
        }
    });

     
        
    
}
    
    
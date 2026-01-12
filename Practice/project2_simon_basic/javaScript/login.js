import{
    checkName
} from './functions.js';

let button = document.getElementById("goToGame");
let textField = document.getElementById("textField");
let paragraph = document.getElementsByTagName("p")[0];

button.addEventListener("mouseover", event =>{
    button.style.backgroundColor = "red";
});
button.addEventListener("mouseleave", event =>{
    button.style.backgroundColor = null;
});
button.addEventListener("mousedown", event =>{
    button.style.backgroundColor = "rgba(163, 55, 55, 1)";

    button.style.borderColor = "black"
    button.style.borderWidth = "3px";

    checkName(paragraph, textField);
});
button.addEventListener("mouseup", event => {
    button.style.backgroundColor = "red";
    button.style.borderWidth = "2px";    
});
button.addEventListener("keydown", event => {

    if(event.key == "Enter"){

        button.style.backgroundColor = "rgba(163, 55, 55, 1)";

        button.style.borderColor = "black"
        button.style.borderWidth = "3px";

        checkName(paragraph, textField);
    }
});
button.addEventListener("keyup", event =>{
    button.style.backgroundColor = "red";
    button.style.borderWidth = "2px";    
});
button.addEventListener("blur", event =>{
    button.style.backgroundColor = null;
    button.style.borderRadius = "20%";
});
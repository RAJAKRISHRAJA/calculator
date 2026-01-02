
let num = (n) => {
    let input = document.querySelector("input");
    input.value += n;
}


let cal = () => {
    let input = document.querySelector("input");    
    try {
        input.value = eval(input.value);
    } catch (e) {
        input.value = "Error";
    }
}
let del=()=>{
    let input=document.querySelector("input")
    input.value=input.value.slice(0,-1);

}
let ac=()=>{
    let input=document.querySelector("input")
    input.value=""
}
// var a = document.querySelector(".box");
// console.log(a)
// a.innerHTML="heelo"
// a.style.backgroundColor="red"
// a.addEventListener("click",()=>{
//     a.style.position="relative",
//     a.style.left="100px"
// })
var x = document.querySelector(".btn");
var a = document.querySelector(".box")
var flag=0;
x.addEventListener("click", ()=>{
    if(flag==0){
        a.style.display="none"
        console.log("click")
        flag=1;
    }else{
        a.style.display="block"
        console.log("click")
        flag=0;
    }
    
})
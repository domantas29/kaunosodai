document.addEventListener("DOMContentLoaded",function(){
    let nuoroda=document.getElementById("nuoroda");
    let failas=document.getElementById("failasx");
    let nuoroda1=document.getElementById("nuorodos");
    let failas1=document.getElementById("ffailai");
    nuoroda.addEventListener("click",function(){
        nuoroda1.style.display="block";
        failas1.style.display="none";
    })
    failas.addEventListener("click",function(){
        failas1.style.display="block";
        nuoroda1.style.display="none";
    })
})


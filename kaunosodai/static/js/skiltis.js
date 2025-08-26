document.addEventListener("DOMContentLoaded", function() {
    let skiltis=window.location.pathname.split("/")[2];
    let skiltys= document.querySelectorAll(".td");
    let skiltis_mobile=document.querySelector(".sktil");
    let klausimas=document.querySelector("#uzduoti_klausima");
    skiltys.forEach((s) => {
        if (skiltis===s.dataset.setSkiltis)
        {
            skiltis_mobile.innerHTML=s.innerHTML;
            s.style.backgroundColor="#B10F2E";
        }
        else{
            s.style.backgroundColor="#1B3022";
        }
    })
    if (skiltis==="klausimai")
    {
        klausimas.style.display="block";
    }
})
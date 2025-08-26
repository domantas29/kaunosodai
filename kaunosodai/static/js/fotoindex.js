document.addEventListener("DOMContentLoaded",function(){
    let div=document.querySelector("#nuotraukos");
    if (screen.orientation.type==="landscape-primary"){
        for (let i=1; i<=5; i++)
        {
            let img=document.createElement("img");
            img.className="foto hidden-xs";
            img.src=`/static/img/foto${i}.jpg`;
            div.append(img);

        }
    }
    else{
        for (let i=6; i<=10; i++)
        {
            let img=document.createElement("img");
            img.className="foto hidden-sm hidden-md hidden-lg";
            img.src=`/static/img/foto${i}.jpg`;
            div.append(img);
        }
    }
    let foto=document.querySelectorAll(".foto");
    animation(foto);
})

function animation(fotos)
{
    fotos.forEach((foto, i) => {
        setTimeout(() => {
        foto.style.animationPlayState="running";
        }, 4000 * i)
    })
}


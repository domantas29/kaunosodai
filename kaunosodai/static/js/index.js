document.addEventListener("DOMContentLoaded",function(){
    let menuicon=document.getElementById("menuicon");
    let menuicon2=document.getElementById("menuicon2");
    let menuscreen=document.getElementsByClassName("menuscreen")[0];
    let menuscreen2=document.getElementById("menuscreen2");
    let menubar1=document.getElementsByClassName("menubar1");
    let menubar2=document.getElementsByClassName("menubar2");
    let menubar3=document.getElementsByClassName("menubar3");
    let menucol=document.getElementById("menucol");
    let menucol2=document.getElementById("searchcol");
    let a;
    let b;
    let screenWidth = window.innerWidth;
    menuicon.addEventListener("click",function(){
        if (screenWidth>768)
            {
                a=1.3;
                b=40;
            }
        else
            {
                a=1;
            }
        if(menuscreen.style.visibility!="visible")
        {
            menuscreen.style.visibility="visible";
            menubar1[0].style.transform=`translate(0, ${a}vh) rotate(40deg)`;
            menubar3[0].style.transform=`translate(0, -${a}vh) rotate(-40deg)`;
            menubar2[0].style.opacity="0";
            if (screenWidth>768)
            {
                menucol.style.backgroundColor="#B10F2E";
            }
            if(menuscreen2.style.visibility!="hidden")
            {
            menuscreen2.style.visibility="hidden";
            menucol2.style.backgroundColor="#023C1D";
            }
        }
        else
        {
            menuscreen.style.visibility="hidden";
            menubar1[0].style.transform="translate(0, 0px) rotate(0deg)";
            menubar3[0].style.transform="translate(0, 0px) rotate(0deg)";
            menubar2[0].style.opacity="100";
            menucol.style.backgroundColor="#023C1D";
        }
    })

    menuicon2.addEventListener("click",function(){
        if(menuscreen2.style.visibility!="visible")
        {
            menuscreen2.style.visibility="visible";
            if (screenWidth>768)
            {
                menucol2.style.backgroundColor="#B10F2E";
            }
            if(menuscreen.style.visibility!="hidden")
            {
            menuscreen.style.visibility="hidden";
            menubar1[0].style.transform="translate(0, 0px) rotate(0deg)";
            menubar3[0].style.transform="translate(0, 0px) rotate(0deg)";
            menubar2[0].style.opacity="100";
            menucol.style.backgroundColor="#023C1D";
            }
        }
        else
        {
            menuscreen2.style.visibility="hidden";
            menucol2.style.backgroundColor="#023C1D";
        }
    })
})

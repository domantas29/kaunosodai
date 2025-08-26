document.addEventListener("DOMContentLoaded",function(){
    let images=document.querySelectorAll(".virsutine");
    console.log(images);
    if (images.length<2)
    {
        images[0].style.display="block";
    }
    else
    {
    let offset =[];
    let offset2= [];
    for (let i=0; i<images.length; i++)
    {
        if(i==0)
        {
            images[i].style.display="block";
            offset[i]=100;
        }
        else
        {
            images[i].style.display="none";
            offset[i]=100*-1;
        }
    }
        function naujas(j)
        {
            if (j==0)
            {
                for(let s=0; s>=-100;s=s-2)
                {
                    setTimeout(() => {images[images.length-1].style.transform=`translateX(${-100+s}%)`}, 4000-s*5);
                }
                setTimeout(() => {images[images.length-1].style.display="none"}, 5000);
                setTimeout(() => {images[images.length-1].style.transform="translateX(100%)"}, 5000);
            }
            else
            {
                for (let s=0; s>=-100;s=s-2)
                {
                    setTimeout(() => {images[j-1].style.transform=`translateX(${offset[j]+100+s}%)`}, 4000-s*5);
                }
                setTimeout(() => {images[j-1].style.display="none"}, 5000);
                setTimeout(() => {images[j-1].style.transform="translateX(100%)"}, 5000);
            }
            setTimeout(() => {images[j].style.display="block"}, 4000);
            if(j!=0)
            {
                for (let s=0; s>=-100;s=s-2)
                    {
                        setTimeout(() => {images[j].style.transform=`translateX(${offset[j]+(100+s)}%)`}, 4000-s*5);
                    }
                setTimeout(() => {images[j].style.transform="translateX(0)"}, 5000);
            }
            else
            {
                for (let s=0; s>=-100;s=s-2)
                    {
                        setTimeout(() => {images[j].style.transform=`translateX(${offset[j]+s}%)`}, 4000-s*5);
                    }
                setTimeout(() => {images[j].style.transform="translateX(0)"}, 5000);
            }




                if(j==images.length-1)
                {
                    setTimeout(() => {naujas(0)}, 5000);
                }
                else
                {
                    setTimeout(() => {naujas(j+1)}, 5000);
                }
        }
    naujas(1);
    }
})

document.addEventListener("DOMContentLoaded",function(){
    let pplus=document.getElementById("pastraipa_plus");
    let nplus=document.getElementById("nuoroda_plus");
    let ntplus=document.getElementById("nuotrauka_plus");
    let fplus=document.getElementById("failas_plus");
    let p=document.getElementById("pastraipa1");
    let forp=document.getElementById("forpastraipa1");
    let pastraipos=document.getElementById("pastraipos");
    let ffailai=document.getElementById("ffailai");
    let ffailas1=document.getElementsByClassName("ffailas")[0];
    let ffailas=document.getElementsByClassName("ffailas");
    let nuoroda=document.getElementsByClassName("nuoroda");
    let nuorodos=document.getElementById("nuorodos");
    let nuotrauka=document.getElementsByClassName("nuotrauka");
    let nuotraukos=document.getElementById("nuotraukos");
    let pastraipa1div=document.getElementById("pastraipa1div");
    let nuoroda1=document.getElementById("nuoroda1");
    let pastraipat=document.getElementsByClassName("pastraipat");
    let pplusy=document.getElementsByClassName("forpastraipay");
    let xi=document.getElementsByClassName("xi");
    let x=document.getElementsByClassName("xas");
    let nuotrauka1=document.getElementById("1");
    console.log(nuotrauka1);
    let countpplus=0;
    let countnplus=0;
    let countntplus=0;
    let countfplus=0;


    for (let r in pastraipat)
    {
        if (pastraipat[parseInt(r)])
        {
        prideda_atimaXY(parseInt(r)+1);
        countpplus++;
        }
    }

    for (let n in nuoroda)
        {
            if (nuoroda[parseInt(n)])
            {
            countnplus++;
            }
        }

    for (let nt in nuotrauka)
        {
            if (nuotrauka[parseInt(nt)])
            {
                countntplus++;
            }
        }

    for (let f in ffailas)
        {
            if (ffailas[parseInt(f)])
            {
            countfplus++;
            }
        }


    pplus.addEventListener("click",function(){
        countpplus++;
        pastraipos.append(prideda(pastraipa1div,countpplus));
        prideda_atima();
    })
    fplus.addEventListener("click",function(){
        countfplus++;
        ffailai.append(pridedaf(ffailas1, countfplus))
    })
    for (let x1 in x)
    {
        if(x[parseInt(x1)])
        {
            x[parseInt(x1)].addEventListener("click", function(){
                let x2=this.parentElement.parentElement.id;
                let nuotrauka=document.getElementsByClassName("nuotrauka")
                sutvarkoNTY(parseInt(x2), nuotrauka);
                this.parentElement.parentElement.remove();
                countntplus--;
            } )
        }
    }

    for (x1 in xi)
    {
        if (xi[parseInt(x1)])
        {
            xi[parseInt(x1)].addEventListener("click", function(){
                let x2=this.parentElement.getAttribute('name');
                let ffailas=document.getElementsByClassName("ffailas")
                sutvarkoF(parseInt(x2), ffailas);
                this.parentElement.remove();
            } )
        }
    }



    nuoroda[0].getElementsByClassName("x")[0].addEventListener("click",function(){
        console.log(this);
        let i2=this.parentElement.getAttribute('name');
        sutvarkoNY(i2,nuoroda);
        this.parentElement.remove();
        countnplus--;
    })
    nplus.addEventListener("click", function() {
        countnplus++;
        let n2=nuoroda1.cloneNode(true);
        n2.id=`nuoroda${countnplus}`;
        n2.getElementsByClassName("title")[0].textContent=`Nuoroda-${countnplus}:`;
        let label=n2.getElementsByClassName("nuorodos_label")
        label[0].htmlFor=`nuorodos_tekstas${countnplus}`;
        label[1].htmlFor=`nuorodos_nuoroda${countnplus}`;
        label[2].htmlFor=`nuorodos_tekstas${countnplus}`;
        let n21=n2.getElementsByClassName("nuorodos_tekstas")[0];
        n21.value="";
        n21.name=`nuorodos_tekstas${countnplus}`;
        let n22=n2.getElementsByClassName("nuorodos_nuoroda")[0];
        n22.value="";
        n22.name=`nuorodos_nuoroda${countnplus}`;
        let n23=n2.getElementsByClassName("nuorodos_tekstas")[1]
        n23.value="";
        n23.name=`skaicius${countnplus}`;
        n2.setAttribute('name', `${countnplus}`);
        nuorodos.append(n2);
        let x=n2.getElementsByClassName("x")[0];
        x.addEventListener("click", function(){
            let i2=this.parentElement.getAttribute('name');
            sutvarkoNY(i2,nuoroda);
            this.parentElement.remove();
            countnplus--;
        })
    });




        function prideda(pastraipa1div, countpplus)
        {
            let pastraipa2=pastraipa1div.cloneNode(true);
            pastraipa2.id=`pastraipa${countpplus}div`;
            pastraipa2.setAttribute('name', `${countpplus}`);
            let p2=pastraipa2.getElementsByClassName("pastraipa");
            let forp2=pastraipa2.getElementsByClassName("label2");
            p2[0].setAttribute('name', `pastraipa${countpplus}`);
            p2[0].id=`pastraipa${countpplus}`;
            p2[0].value="";
            forp2[0].htmlFor=`pastraipa${countpplus}`;
            forp2[0].id=`forpastraipa${countpplus}`;
            forp2[0].textContent=`Pastraipa-${countpplus}:`;
            forp2[1].htmlFor=`pastraipa${countpplus}`;
            forp2[1].id=`forpastraipa${countpplus}y`;
            forp2[2].htmlFor=`pastraipa${countpplus}`;
            forp2[2].id=`forpastraipa${countpplus}x`;
            return pastraipa2;
        }

        function pridedaf(ffailas1, countfplus)
        {
            let ffailas2=ffailas1.cloneNode(true);
            ffailas2.setAttribute('name', `${countfplus}`);
            let title=ffailas2.getElementsByClassName("title")[0];
            let x=ffailas2.getElementsByClassName("xi")[0];
            let nuorodos_label=ffailas2.getElementsByClassName("nuorodos_label");
            let ffailas_input=ffailas2.getElementsByClassName("ffailas2")[0];
            let failo_tekstas=ffailas2.getElementsByClassName("nuorodos_tekstas")[0];
            let failo_skaicius=ffailas2.getElementsByClassName("nuorodos_tekstas")[1];
            let fskiltis=ffailas2.getElementsByClassName("fskiltis");
            let fskiltis_label=ffailas2.getElementsByClassName("fskiltis_label");
            fskiltis[0].setAttribute('name', `fskiltis${countfplus}`);
            fskiltis[1].setAttribute('name', `fskiltis${countfplus}`);
            fskiltis[2].setAttribute('name', `fskiltis${countfplus}`);

            fskiltis[0].id=`kreipimasis${countfplus}`
            fskiltis[1].id=`teisesaktas${countfplus}`
            fskiltis[2].id=`kita${countfplus}`

            fskiltis[0].checked=false;
            fskiltis[1].checked=false;
            fskiltis[2].checked=false;

            fskiltis_label[0].htmlFor=`kreipimasis${countfplus}`;
            fskiltis_label[1].htmlFor=`teisesaktas${countfplus}`;
            fskiltis_label[2].htmlFor=`kita${countfplus}`;

            nuorodos_label[1].textContent="Failas:";
            nuorodos_label[1].htmlFor=`ffailas${countfplus}`;
            nuorodos_label[2].textContent="Tekstas:";
            nuorodos_label[2].htmlFor=`failo_tekstas${countfplus}`;
            nuorodos_label[3].textContent="Pastraipa:";
            nuorodos_label[3].htmlFor=`failo_skaicius${countfplus}`;
            ffailas_input.setAttribute('name', `ffailas${countfplus}`);
            ffailas_input.value='';
            title.textContent=`Failas-${countfplus}:`;
            failo_tekstas.setAttribute('name', `failo_tekstas${countfplus}`);
            failo_tekstas.value="";
            failo_skaicius.setAttribute('name', `failo_skaicius${countfplus}`);
            failo_skaicius.value="";
            x.addEventListener("click", function(){
                let x2=this.parentElement.getAttribute('name');
                let ffailas=document.getElementsByClassName("ffailas")
                sutvarkoF(parseInt(x2), ffailas);
                this.parentElement.remove();
            } )
            return ffailas2;
        }

        function pridedaY(pastraipa1div,i2)
        {
            let h=parseInt(i2)+1;
            let pastraipa2=pastraipa1div.cloneNode(true);
            pastraipa2.setAttribute('name', `${h}`);
            pastraipa2.id=`pastraipa${h}div`;
            pastraipa2.setAttribute('name', `${h}`);
            let p2=pastraipa2.getElementsByClassName("pastraipa");
            let forp2=pastraipa2.getElementsByClassName("label2");
            p2[0].setAttribute('name', `pastraipa${h}`);
            p2[0].id=`pastraipa${h}`;
            p2[0].value="";
            forp2[0].htmlFor=`pastraipa${h}`;
            forp2[0].id=`forpastraipa${h}`;
            forp2[0].textContent=`Pastraipa-${h}:`;
            forp2[1].htmlFor=`pastraipa${h}`;
            forp2[1].id=`forpastraipa${h}y`;
            forp2[2].htmlFor=`pastraipa${h}`;
            forp2[2].id=`forpastraipa${h}x`;
            return pastraipa2;
        }



        function sutvarkoX(i2, pastraipat)
        {
            let i=parseInt(i2,10);
            for (let a in pastraipat)
            {
                if (parseInt(a)+1>i)
                {
                    pastraipat[a].setAttribute('name', `${parseInt(pastraipat[a].getAttribute('name'))-1}`);
                    pastraipat[a].id=`pastraipa${pastraipat[a].getAttribute('name')}div`;
                    let b=pastraipat[a].getElementsByClassName("labela");
                    b[0].htmlFor=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[0].id=`forpastraipa${pastraipat[a].getAttribute('name')}`;
                    b[0].textContent=`Pastraipa-${pastraipat[a].getAttribute('name')}:`;
                    b[1].htmlFor=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[1].id=`forpastraipa${pastraipat[a].getAttribute('name')}x`;
                    b[2].setAttribute('name', `pastraipa${pastraipat[a].getAttribute('name')}`);
                    b[2].id=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[3].id=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[3].setAttribute('name', `pastraipa${pastraipat[a].getAttribute('name')}`);
                }
            }
        }


        function sutvarkoY(i2, pastraipat)
        {
            let i=parseInt(i2,10);
            for (let a in pastraipat)
            {
                if (parseInt(a)+1>i && pastraipat[a])
                {
                    pastraipat[a].setAttribute('name', `${parseInt(pastraipat[a].getAttribute('name'))+1}`);
                    pastraipat[a].id=`pastraipa${pastraipat[a].getAttribute('name')}div`;
                    let b=pastraipat[a].getElementsByClassName("labela");
                    b[0].htmlFor=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[0].id=`forpastraipa${pastraipat[a].getAttribute('name')}`;
                    b[0].textContent=`Pastraipa-${pastraipat[a].getAttribute('name')}:`;
                    b[1].htmlFor=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[1].id=`forpastraipa${pastraipat[a].getAttribute('name')}x`;
                    b[2].setAttribute('name', `pastraipa${pastraipat[a].getAttribute('name')}`);
                    b[2].id=`pastraipa${pastraipat[a].getAttribute('name')}`;
                    b[3].setAttribute('name', `pastraipa${pastraipat[a].getAttribute('name')}`);
                    b[3].id=`pastraipa${pastraipat[a].getAttribute('name')}`;
                }
            }
        }


        function prideda_atimaXY(h)
        {
            console.log(h);
            let pminus=document.getElementById(`forpastraipa${h}x`);
            pminus.addEventListener("click",function(){
                let i2=this.parentElement.getAttribute('name');
                sutvarkoX(i2,pastraipat);
                this.parentElement.remove()
                countpplus--;
            })
            let pplus=document.getElementById(`forpastraipa${h}y`);
            pplus.addEventListener("click",function(){
                countpplus++;
                let i2=this.parentElement.getAttribute('name');
                sutvarkoY(i2,pastraipat);
                this.parentElement.insertAdjacentElement('afterend',pridedaY(pastraipa1div, i2));
                prideda_atimaXY(parseInt(i2)+1);
            })
        }




        function prideda_atima()
        {
            let pminus=document.getElementById(`forpastraipa${countpplus}x`);
            pminus.addEventListener("click",function(){
                let i2=this.parentElement.getAttribute('name');
                sutvarkoX(i2,pastraipat);
                this.parentElement.remove()
                countpplus--;
            })
            let pplus=document.getElementById(`forpastraipa${countpplus}y`);
            pplus.addEventListener("click",function(){
                countpplus++;
                let i2=this.parentElement.getAttribute('name');
                sutvarkoY(i2,pastraipat);
                this.parentElement.insertAdjacentElement('afterend',pridedaY(pastraipa1div, i2));
                prideda_atimaXY(parseInt(i2)+1);
            })
        }




        function sutvarkoNY(i2, nuoroda)
        {
            let i=parseInt(i2,10);
            for (let a in nuoroda)
            {
                if (parseInt(a)+1>i && nuoroda[a])
                {
                    nuoroda[a].setAttribute('name',`${a}`);
                    nuoroda[a].id=`nuoroda${a}`;
                    let b=nuoroda[a].getElementsByClassName("title")[0];
                    b.textContent=`Nuoroda-${a}:`;
                    let label=nuoroda[a].getElementsByClassName("nuorodos_label")
                    label[0].htmlFor=`nuorodos_tekstas${a}`;
                    label[1].htmlFor=`nuorodos_nuoroda${a}`;
                    label[2].htmlFor=`nuorodos_tekstas${a}`;
                    let n21=nuoroda[a].getElementsByClassName("nuorodos_tekstas")[0];
                    n21.value="";
                    n21.name=`nuorodos_tekstas${a}`;
                    let n22=nuoroda[a].getElementsByClassName("nuorodos_nuoroda")[0];
                    n22.value="";
                    n22.name=`nuorodos_nuoroda${a}`;
                    let n23=nuoroda[a].getElementsByClassName("nuorodos_tekstas")[1]
                    n23.value="";
                    n23.name=`nuorodos_tekstas${a}`;
                }
            }
        }

        function sutvarkoF(x2, ffailai)
        {
            for (let a in ffailai)
            {
                if (parseInt(a)+1>x2 && ffailai[a])
                {
                    console.log(x2)
                    console.log(a);
                    ffailai[a].setAttribute('name', `${a}`);
                    let title=ffailai[a].getElementsByClassName("title")[0];
                    let x=ffailai[a].getElementsByClassName("x")[0];
                    let ffailas_input=ffailai[a].getElementsByClassName("ffailas2")[0];
                    let nuorodos_label=ffailai[a].getElementsByClassName("nuorodos_label");
                    let failo_tekstas=ffailai[a].getElementsByClassName("nuorodos_tekstas")[0];
                    let failo_skaicius=ffailai[a].getElementsByClassName("nuorodos_tekstas")[1];
                    nuorodos_label[0].htmlFor=`ffailas${a}`;
                    nuorodos_label[1].htmlFor=`failo_tekstas${a}`;
                    nuorodos_label[2].htmlFor=`failo_skaicius${a}`;
                    ffailas_input.setAttribute('name', `ffailas${a}`);
                    title.textContent=`Failas-${a}:`;
                    failo_tekstas.setAttribute('name', `failo_tekstas${a}`);
                    ffailas_input.setAttribute('name', `ffailas${a}`);
                    title.textContent=`Failas-${a}`;

                }
            }
            countfplus--;
        }


        function sutvarkoNTY(i2, nuotrauka)
        {
            let i=parseInt(i2,10);
            for (let b of nuotrauka)
            {
                let a=b.id;
                if (parseInt(a)+1>i && b)
                {
                    let c=parseInt(b.id)-1;
                    b.id=`${c}`;
                    let label=b.getElementsByClassName("drop-zone")[0];
                    label.htmlFor=`failas${c}:`;
                    let title=label.getElementsByClassName("title")[0];
                    title.textContent=`Nuotrauka-${c}:`;
                    console.log(title);
                    let failas=b.getElementsByClassName("failas")[0];
                    failas.id=`failas${c}`;
                    failas.setAttribute('name', `failas${c}`);
                }
            }
        }




























        ntplus.addEventListener("click", function(){
            countntplus++;
            console.log(countntplus);
            let nt2=nuotrauka1.cloneNode(true);
            nt2.id=`${countntplus}`
            let label=nt2.getElementsByClassName("drop-zone");
            label[0].htmlFor=`failas${countntplus}`;
            let labela=label[0].getElementsByClassName("label2");
            labela[0].textContent=`Nuotrauka-${countntplus}:`;
            let fili=nt2.getElementsByClassName("failas");
            fili[0].value="";
            fili[0].name=`failas${countntplus}`;
            fili[0].id=`failas${countntplus}`;
            nuotraukos.append(nt2);
            let prev=label[0].getElementsByClassName("filedrop");
            let prew=prev[0].getElementsByClassName("image-preview");
            prew[0].src="";
            prev[0].style.paddingBottom="56.25%";
            let nx=nt2.getElementsByClassName("xas")[0];
            nx.addEventListener("click",function(){
                let i2=this.parentElement.parentElement.id;
                console.log(i2);
                sutvarkoNTY(i2,nuotrauka);
                this.parentElement.parentElement.remove();
                countntplus--;
            })
                            // Select all file input elements, drop zones, and image preview elements
        const fileInputs = Array.from(document.getElementsByClassName('failas'));
        const dropZones = Array.from(document.getElementsByClassName('filedrop'));
        const imagePreviews = Array.from(document.getElementsByClassName('image-preview'));

        // Loop through each drop zone and bind events to corresponding input and preview
        dropZones.forEach((dropZone, index) => {
            const fileInput = fileInputs[index];
            const imagePreview = imagePreviews[index];

            // Dragover event to give visual feedback
            dropZone.addEventListener('dragover', function (event) {
                event.preventDefault(); // Prevent default drag behavior
                dropZone.classList.add('dragover'); // Add dragover visual feedback
            });

            // Dragleave event to remove visual feedback
            dropZone.addEventListener('dragleave', function () {
                dropZone.classList.remove('dragover'); // Remove dragover feedback
            });

            // Drop event to handle dropped files
            dropZone.addEventListener('drop', function (event) {
                event.preventDefault(); // Prevent default browser behavior
                dropZone.classList.remove('dragover'); // Remove visual feedback

                const files = event.dataTransfer.files; // Get the dropped files
                if (files.length > 0) {
                    fileInput.files = files; // Set the files to the input
                    previewImage(files[0], imagePreview, dropZone); // Preview the first file
                }
            });

            // Click event to trigger file input dialog
            dropZone.addEventListener('click', function () {
                fileInput.click(); // Open the file dialog
            });

            // Change event to handle file selection
            fileInput.addEventListener('change', function () {
                if (fileInput.files.length > 0) {
                    previewImage(fileInput.files[0], imagePreview, dropZone); // Preview the selected file
                }
            });
        });

        // Image preview function
        function previewImage(file, imagePreview, dropZone) {
            // Check if the file is an image
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();

                reader.onload = function (e) {
                    imagePreview.src = e.target.result; // Set the image preview source
                    imagePreview.style.display = 'block'; // Show the image preview
                    dropZone.style.padding = '0px'; // Adjust padding if needed
                };

                reader.readAsDataURL(file); // Read the image file as a data URL
            } else {
                alert('Please select a valid image file.'); // Notify the user if the file is invalid
            }
        }
        })

    })












const ucurButon = document.getElementById("ucur-buton");
const dilekInput = document.getElementById("dilek-input");

ucurButon.addEventListener("click", function() {

    const yeniFener = document.createElement("div");
    yeniFener.classList.add("fener");

    const rastgele = Math.random();

    if(dilekInput.value !== "") 
    {
        yeniFener.innerText = dilekInput.value;
    }
    else
    {
        yeniFener.innerText = " ";

        if (rastgele < 0.3)
    {
        yeniFener.classList.add("pembe")
    }

    if (rastgele > 0.7)
    {
        yeniFener.classList.add("uzak");
    }
    }

    
    
    
    
    const randomleft = Math.random() * 90;

    document.getElementById("background").appendChild(yeniFener);
    
    yeniFener.style.left = randomleft +"vw";

    setTimeout(() => {
        if (yeniFener.classList.contains("uzak"))
        {
            yeniFener.style.transition = "transform 12s linear opacity 10s";
        }

        yeniFener.style.transform = "translateY(-100vh)";
        yeniFener.style.opacity = "0";
    }, 50);

    setTimeout(() => {
        yeniFener.remove();
    }, 70000);

    dilekInput.value = "";

});

console.log("Kar Testi");

function karyagsin() {

    const karTanesi = document.createElement("div");
    karTanesi.classList.add("kar");

    const karboyut = Math.random() * 3 + 2 + "px";
    karTanesi.style.width = karboyut;
    karTanesi.style.height = karboyut;

    karTanesi.style.left = Math.random() * 98 + "vw";
    
    document.getElementById("background").appendChild(karTanesi);

    setTimeout(() => {
        karTanesi.style.top = "110vh";
        karTanesi.style.opacity = "0.2";
    }, 100);


    setTimeout(() => {
        karTanesi.remove();
    }, 9000);
}

setInterval(karyagsin, 200);

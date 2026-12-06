let nyert =0;
let vesztett = 0;
let dontetlen = 0;

function jatszik(jatekos) {
    console.log("Játékos választása:"+ jatekos)
    return jatekos
}
function kiertekel(j,g){
    if (j === g) {
        return "döntetlen"
    } else if (j === "Kő" && g === "Olló") {
        return "nyert"
    } else if (j==="Olló" && g ==="Papír") {
        return  "nyert"
    } else if (j ==="Papír" && g ==="Kő") {
        return  "nyert"
    } else {
        return "vesztett"
    }
    
}
function szovegezo(eredmeny, j, g){
    function eldonto(eredmeny){
            if (eredmeny === "döntetlen"){
                return "döntetlen";
            }
            else {
                return `Játékos ${eredmeny}`
            }
        } 
    const eldonto_string = eldonto(eredmeny)
    const vissza_string = `A játékos választása: ${j} <br> A gép választása: ${g} <br> A játék eredménye: ${eldonto_string}`
    return vissza_string
}
function jatek(valasztas) {
    const lehetosegek = ['Kő','Papír','Olló'];
    const i = Math.floor(Math.random()*3);
    const g = lehetosegek[i];
    const jatekos_tipp = jatszik(valasztas);
    const eredmeny =  kiertekel(jatekos_tipp,g);
    if (eredmeny === "nyert"){
        nyert++;
    }
    else if (eredmeny === "vesztett"){
        vesztett++;
    }
    else {
        dontetlen++;
    }
    const szoveg = szovegezo(eredmeny,jatekos_tipp,g);
    console.log(eredmeny);
    const uzenet = document.getElementById('uzenet');
    uzenet.innerHTML=`Az eredmény:<br>${szoveg}`;
    const jatekosPontszam = document.getElementById("jatekosNyertKorei");
    jatekosPontszam.innerHTML=nyert;
    const gepPontszam = document.getElementById("gepNyertKorei");
    gepPontszam.innerHTML=vesztett;
    const dontetlenAllas = document.getElementById("dontetlen");
    dontetlenAllas.innerHTML=dontetlen;
    const allas = document.getElementById("allas")
    if (nyert > vesztett){
        allas.innerHTML="Játékos áll nyerésre";
    }
    else if (nyert<vesztett){
        allas.innerHTML="Gép áll nyerésre";
    }
    else {
        allas.innerHTML="Eddig döntetlen";
    }
}

function torol(){
    nyert = 0;
    vesztett = 0;
    dontetlen = 0;
    document.getElementById("uzenet").innerHTML="";
    document.getElementById("jatekosNyertKorei").innerHTML=nyert;
    document.getElementById("gepNyertKorei").innerHTML=vesztett;
    document.getElementById("dontetlen").innerHTML=dontetlen;
    document.getElementById("allas").innerHTML="";

}

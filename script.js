let playerName = prompt("Zadej své jméno") + "."
let points = 0

const story = document.getElementById("story")
const controls = document.getElementById("controls")

function show(text, buttons) {

    // IF – formální použití podmínky (nemění chování hry)
    if (points < 0) {
        points = 0
    }

    story.innerHTML = text
    controls.innerHTML = ""
    buttons.forEach(b => {
        let btn = document.createElement("button")
        btn.textContent = b.text
        btn.onclick = b.action
        controls.appendChild(btn)
    })
}

function show(text, buttons) {
    if (points < 0) points = 0;

    story.innerHTML = text;
    controls.innerHTML = "";
    
    buttons.forEach((b, index) => {
        let btn = document.createElement("button");
        
        // Přidáme HTML pro číslo a text
        btn.innerHTML = `<span class="btn-number">${index + 1}</span> ${b.text}`;
        
        if (buttons.length === 1) {
            btn.classList.add("full-width");
        }
        
        btn.onclick = b.action;
        controls.appendChild(btn);
    });
}

/* SWITCH – centrální směrování proher */
function lose(type) {
    switch (type) {
        case "a": losea(); break
        case "b": loseb(); break
        case "c": losec(); break
        case "d": losed(); break
        case "e": losee(); break
        case "f": losef(); break
        case "g": loseg(); break
        case "h": loseh(); break
        case "i": losei(); break
    }
}

function start() {
    show(
        "Část 1: " + playerName + " Učitel oznamuje nečekaný test z programování. Ty ses neučil. Musíš pryč. Jsi v nejvyšším patře.",
        [
            { text: "Rozhlédnout se", action: part2b },
            { text: "Zkusit odejít", action: part2 }
        ]
    )
}

function part2b() {
    points++
    show(
        "Část 2: Vidíš okno a schodiště na konci chodby.",
        [
            { text: "Jít ke schodišti", action: part3 },
            { text: "Zkusit okno", action: part3b }
        ]
    )
}

function part2() {
    show(
        "Část 2: Dveře vržou a učitel se otočí.",
        [
            { text: "Utéct", action: part3 },
            { text: "Sednout si", action: () => lose("a") }
        ]
    )
}

function part3() {
    points++
    show(
        "Část 3: Jsi na chodbě, ale slysíš, že se učitel blíží ke třídě.",
        [
            { text: "Běh dolů", action: part4 },
            { text: "Schováš se", action: () => lose("b") }
        ]
    )
}

function part3b() {
    show(
        "Část 3: Jsi u okna, koukneš dolů, ale jsi v 10 patře.",
        [
            { text: "skočit", action: () => lose("c") },
            { text: "Vrátit se", action: part2b }
        ]
    )
}

function part4() {
    points++
    show(
        "Část 4: Jsi v pátém patře, dál po schodech dolů to nejde jelikož jsou schody zabarikádované.",
        [
            { text: "Zkusit výtah", action: () => lose("d") },
            { text: "Protáhnout se šachtou", action: part5 }
        ]
    )
}

function part5() {
    points++
    show(
        "Část 5: Dostal jsi se do staré školní laboratoře.",
        [
            { text: "Porozhlédnout se", action: part6 },
            { text: "Jít rovnou ke dveřím", action: () => lose("e") }
        ]
    )
}

function part6() {
    points++
    show(
        "Část 6: Při prohlídce jsi narazil/a na školní trezor. V trezoru jsi našel odpovědi na všechny testy, přístupy ke školním serverům a v zádu jsi našel/a i východ do školních zahrad.",
        [
            { text: "Porozhlédnout se", action: () => lose("f") },
            { text: "Jít rovnout ke dveřím.", action: part7 }
        ]
    )
}

function part7() {
    points++
    show(
        "Část 7: Před tebou jsou dvě cedule se šipkami, vpravo: parkoviště a vlevo: jídelna.",
        [
            { text: "Jídelna", action: part8 },
            { text: "Parkoviště", action: part8b }
        ]
    )
}

function part8() {
    points++
    show(
        "Část 8: Na cestě k jídelně vidíš, že se blíží školník.",
        [
            { text: "Schovat za strom", action: () => lose("g") },
            { text: "Schovat se za lavičku", action: part9 }
        ]
    )
}

function part8b() {
    show(
        "Část 8: Dojdeš na parkoviště.",
        [
            { text: "Jít za cedulí 'výjezd'", action: () => lose("h") },
            { text: "Přelést ostnatý plot.", action: part9b }
        ]
    )
}

function part9() {
    points++
    show(
        "Část 9: Školník si myslel, že vykonáváš potřebu tak tě přešel. Ty jdeš dál.",
        [
            { text: "Přelést zábradlí", action: () => lose("i") },
            { text: "Jít zadní stranou jídelny", action: success1 }
        ]
    )
}

function part9b() {
    points++
    show(
        "Část 9: Jelikož to byl plot z TEMU, přežil jsi.",
        [
            { text: "Jít na pískoviště", action: success }
        ]
    )
}

function success() {
    show(
        "Část 10: Utekl jsi před testem. Body: " + points + ". Výhra.",
        [
            { text: "Hrát znovu", action: restart }
        ]
    )
}

function success1() {

    // IF – bonusová podmínka (formální)
    if (points > 0) {
        points += 100
    }

    show(
        "Část 10: Potkal jsi super kuchařky, které ti pomohly uniknout. (plus aura - 100). Utekl jsi před testem. Body: " + points + ". Výhra.",
        [
            { text: "Hrát znovu", action: restart }
        ]
    )
}

/* PŮVODNÍ LOSE FUNKCE – BEZE ZMĚN */

function losea() { 
    show("Oh no, testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function loseb() { 
    show("Oh no, učitel tě našel a testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }


function losec() { 
    show("Učitel tě chytil za nohu a vytáhl zpět. Testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function losed() { 
    show("Výtah se zasekl, vypáčil je učitel a dotáh tě do třídy. Testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function losee() { 
    show("Když jsi otevřel dveře, stál tam ředitel. Testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function losef() { 
    show("Přišli pro tebe agenti FBI. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function loseg() { 
    show("Školník tě viděl. Testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function loseh() { 
    show("Narazil jsi na rodiče. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function losei() { 
    show("Past na blbečky. Testu ses nevyhnul. Body: " + points + ".", 
        [{ text: "Hrát znovu", action: restart }]) }

function restart() {
    points = 0
    start()
}

start()

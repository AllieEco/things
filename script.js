let things = 200;
let dollars = 20; 
let archived = 0;
let coffee = 0;
let hasEverBoughtCoffee = false; 

function mettreAJourAffichage() {
    document.getElementById("compteur").textContent = things;
    document.getElementById("dollars-compteur").textContent = dollars;
    
    if (hasEverBoughtCoffee) {
        document.getElementById("coffee-compteur").textContent = coffee;
        document.getElementById("coffee-line").style.display = "block";
    } else {
        document.getElementById("coffee-line").style.display = "none";
    }
    
    if (things >= 100) {
        document.getElementById("message").textContent = "You need a coffee...";
    }

    if (coffee >1 && coffee <=2) {
        document.getElementById("message").textContent = "You don't need a coffee...";
    }
    if (coffee >2 && coffee <=3) {
        document.getElementById("message").textContent = "... You'll get a stomachache if you continue";
    }

    if (coffee >3 && coffee <=4) {
        document.getElementById("message").textContent = "And now you feel like smoking even though you've never touched a cigarette in your life !";
    }
    if (coffee >4 && coffee <=5) {
        document.getElementById("message").textContent = "Your smoking coworkers are allowed to take smoking breaks... Well, you assume they are since you've never actually encountered a smoking coworker...";
    }
    gererBoutonGetPaid();
    
    echangerContreCafe();
}

function ajouterUn() {
    if (coffee < 5){
        things = things + 1;
        mettreAJourAffichage();
    }
    else{
        things = things + 2;
        mettreAJourAffichage();
    }
}

function archiverTous() {
    archived = archived + things;
    things = 0;
    mettreAJourAffichage();
    console.log("All things are archived.... you can read this ? Really ?");
    if (archived > 0) {
        document.getElementById("messagearchived").textContent = "Archived Things : " + archived;
    }
}

function gererBoutonGetPaid() {
    const bouton = document.getElementById("bouton-convert-dollar");
    if (things >= 200) {
        bouton.disabled = false;
    } else {
        bouton.disabled = true;
    }
}

function echangerContreDollars() {
    if (things >= 200) {
        things = things - 200;
        dollars = dollars + 1;
        mettreAJourAffichage();
        console.log("And... I... how can you read me ?");
    } else {
        console.log("No work, no nmoney !");
    }
}

function echangerContreCafe() {
    if (dollars >= 3) {
        document.getElementById("messagecoffee").innerHTML = 'You can (need to) buy a coffee <button id="bouton-buy-coffee" onclick="acheterCafe()">Buy a coffee ($3)</button>';
    } else if (hasEverBoughtCoffee) {
        document.getElementById("messagecoffee").innerHTML = 'You need more money for coffee <button id="bouton-buy-coffee" onclick="acheterCafe()" disabled>Buy a coffee ($3)</button>';
    } else {
        document.getElementById("messagecoffee").textContent = "";
    }
}

function acheterCafe() {
    if (dollars >= 3) {
        dollars -= 3;
        coffee = coffee + 1;
        hasEverBoughtCoffee = true; 
        mettreAJourAffichage();
        console.log("Maybe you don't have to drink coffee. Please trust me.");
    } else {
        console.log("We live in capitalism, coffee isn't free !");
    }
}

document.getElementById("bouton-archive").addEventListener("click", archiverTous);
document.getElementById("bouton-convert-dollar").addEventListener("click", echangerContreDollars);

setInterval(ajouterUn, 1000);
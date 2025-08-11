// ========================
// FONCTIONS DE MANIPULATION DE CHAÎNES
// ========================
function inverserChaine(chaine) {
    return chaine.split("").reverse().join("");
}

function compterCaracteres(chaine) {
    return chaine.length;
}

function mettreEnMajuscule(phrase) {
    return phrase
        .split(" ")
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(" ");
}

// ========================
// FONCTIONS DE TABLEAU
// ========================
function trouverMax(tableau) {
    return Math.max(...tableau);
}

function trouverMin(tableau) {
    return Math.min(...tableau);
}

function sommeTableau(tableau) {
    return tableau.reduce((total, valeur) => total + valeur, 0);
}

function filtrerTableau(tableau) {
    return tableau.filter(valeur => valeur > 10);
}

// ========================
// FONCTIONS MATHÉMATIQUES
// ========================
function factorielle(n) {
    if (n < 0) return "Pas défini pour négatif";
    if (n === 0) return 1;
    let resultat = 1;
    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

function estPremier(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function fibonacci(n) {
    let suite = [0, 1];
    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }
    return suite.slice(0, n);
}

// ========================
// INTERACTIONS AVEC HTML
// ========================
function testerChaines() {
    let chaine = document.getElementById("chaineInput").value;
    let result = `
        Inversée : ${inverserChaine(chaine)}<br>
        Caractères : ${compterCaracteres(chaine)}<br>
        Majuscules : ${mettreEnMajuscule(chaine)}
    `;
    document.getElementById("resultChaines").innerHTML = result;
}

function testerTableaux() {
    let tableau = document.getElementById("tableauInput").value.split(",").map(Number);
    let result = `
        Max : ${trouverMax(tableau)}<br>
        Min : ${trouverMin(tableau)}<br>
        Somme : ${sommeTableau(tableau)}<br>
        Filtrés (>10) : ${filtrerTableau(tableau).join(", ")}
    `;
    document.getElementById("resultTableaux").innerHTML = result;
}

function testerMath() {
    let nombre = parseInt(document.getElementById("nombreInput").value);
    let result = `
        Factorielle : ${factorielle(nombre)}<br>
        Premier ? : ${estPremier(nombre)}<br>
        Fibonacci (${nombre} termes) : ${fibonacci(nombre).join(", ")}
    `;
    document.getElementById("resultMath").innerHTML = result;
}
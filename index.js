"use strict";
console.log("hello word");
// 1) I tipi primitivi di TypeScript sono le stesse ereditate da JS ovvero
// string
// boolean
// undefined
// null
// number
// e un extra ovvero any
// 2)
let nome = "Davide";
let eta = 24;
let studiaTS = true;
// 3)
const greet = (name) => {
    return "Ciao!" + name;
};
// 4)
const sum = (a, b) => {
    return a + b;
};
// 5)
const iva = (x) => {
    const ivato = x + x * 0.22;
    return ivato;
};
console.log(iva(100));
// 6)
const lunghezzaStringa = (x, y) => {
    const stringheUnite = x + y;
    return stringheUnite.length;
};
console.log(lunghezzaStringa("Ciao", "Mondo"));
let nome2 = "Piero";
let eta2 = 33;
// 8)
const c = (x) => {
    console.log(x);
};
let universale;
universale = null;
c(universale);
universale = undefined;
c(universale);
universale = 12211;
c(universale);
// 10)
const numbers = [1, 2, 3];
const numbers2 = [1, 2, 3];
// 11)
const arrayTupla = [
    "topo",
    "gigio",
    "bello",
    50,
    2,
];
const classe = [
    { nome: "gigi", voto: 4 },
    { nome: "anna", voto: 2 },
    { nome: "oibors", voto: 6 },
];
const yaris = {
    modello: "Yaris",
    anno: 2000,
    marca: "Toyota",
};
// 17)
const bwm = {
    modello: "bwm",
    anno: 2000,
    marca: "bmw",
    automobile: "si",
};

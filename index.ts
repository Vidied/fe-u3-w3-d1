console.log("hello word");

// 1) I tipi primitivi di TypeScript sono le stesse ereditate da JS ovvero
// string
// boolean
// undefined
// null
// number
// e un extra ovvero any

// 2)
let nome: string = "Davide";
let eta: number = 24;
let studiaTS: boolean = true;

// 3)
const greet = (name: string) => {
  return "Ciao!" + name;
};

// 4)
const sum = (a: number, b: number): number => {
  return a + b;
};

// 5)
const iva = (x) => {
  const ivato = x + x * 0.22;
  return ivato;
};

console.log(iva(100));

// 6)
const lunghezzaStringa = (x: string, y: string): number => {
  const stringheUnite = x + y;
  return stringheUnite.length;
};

console.log(lunghezzaStringa("Ciao", "Mondo"));

// 7 un type union è un metodo per avere una variante che posso essere sia stringa che numero e si scrive mettendo string | number
// in aggiunta è possibile creare un alias per velocizzare le cose esempio
type stringaONumero = string | number;

let nome2: stringaONumero = "Piero";
let eta2: stringaONumero = 33;

// 8)
const c = (x) => {
  console.log(x);
};

let universale: number | null | undefined;
universale = null;
c(universale);
universale = undefined;
c(universale);
universale = 12211;
c(universale);

// 9)
type mesi =
  | "Gennaio"
  | "Febbraio"
  | "Marzo"
  | "Aprile"
  | "Maggio"
  | "Giugno"
  | "Luglio"
  | "Agosto"
  | "Settembre"
  | "Ottobre"
  | "Novembre"
  | "Dicembre";

// 10)
const numbers: number[] = [1, 2, 3];

const numbers2: Array<number> = [1, 2, 3];

// 11)

const arrayTupla: [string, string, string, number, number] = [
  "topo",
  "gigio",
  "bello",
  50,
  2,
];

// 12) interface è estensibile e definisce solo la forma di un oggetto mentre type è più versatile ma non è cambiabile una volta creato

// 13)
interface data {
  firstname: string;
  lastname: string;
  age: number;
}

// 14)
interface dataExtra<c> {
  firstname: string;
  lastname: string;
  age: number;
  email: c;
  numero?: number;
}

// 15)
interface Studente {
  nome: string;
  voto: number;
}

const classe: Studente[] = [
  { nome: "gigi", voto: 4 },
  { nome: "anna", voto: 2 },
  { nome: "oibors", voto: 6 },
];

// 16)
interface Veicolo {
  modello: string;
  anno: number;
  marca: string;
}

const yaris: Veicolo = {
  modello: "Yaris",
  anno: 2000,
  marca: "Toyota",
};

interface auto extends Veicolo {
  automobile: "si" | "no";
}
// 17)
const bwm: auto = {
  modello: "bwm",
  anno: 2000,
  marca: "bmw",
  automobile: "si",
};

// 18) i generics sono dei placeholder comodi per quando non si sa esattamente il tipo di dato che si vorrà utilizzare

// 19) si possono avere più tipi di generics

// 20)
interface AutoInVendita<T> {
  modello: string;
  anno: number;
  usato: T;
}

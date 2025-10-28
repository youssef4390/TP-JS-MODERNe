/*var x = 5
let y = 10
const z = 15
var x = 6
let y = 11
const z = 16
console.log(x)
console.log(y)
console.log(z)*/

/*function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
  console.log(b); // Pourquoi erreur ? car let est seulement accessible dans le bloc 
}
testScope();*/

/*function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("youssef"));
console.log(sayHelloArrow("youssef"));*/
//resultat: Bonjour youssef pour les deux fonctions




/*const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();// bonjour sara
person.sayHelloArrow(); //resultat undefined car y'a pas de this dans une fonction fléchée
*/

// index.js
/*import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));*/


//EXERCICE5//
/*const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);*/


//EXERCICE6//
/*const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2)); // chaque élément est multiplié par 2

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));// nombres pairs 

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));// somme totale


//EXERCICE7//
console.log(nums.find(n => n > 3)); // premier nombre > 3
console.log(nums.some(n => n < 0));// au moins un nombre inf 0
console.log(nums.every(n => n > 0));// tous les nombres sup a 0*/


//EXERCICE8//

/*const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);
//EXERCICE9//
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));*/
 
//EXERCICE10//
/*async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);//affiche la liste des utilisateurs
  } catch (e) {
    console.error("Erreur :", e.message);//message d'erreur en cas de problème
  }
}

getUsers();*/
//resultat: affiche la liste des utilisateurs ou un message d'erreur en cas de problème

//EXERCICE11//

/*const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);*/
//resultat: Bonjour Nadia, il est l'heure a linstant 


//EXERCICE12//

/*const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);// 1 2 3 4 

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);//la somme 
}
console.log(sum(1, 2, 3, 4));*/


//EXERCICE13//

/*const settings = { theme: null };
console.log(settings.theme ?? "light"); // light

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined
*/
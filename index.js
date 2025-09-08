const tall = [12, 5, 8, 25, 67, 41, 2]


// 1/a
for (let i = 0; i < tall.length; i++) {
    console.log(tall[i]);
    
    
}




// 1/b
//skriv ut fra siste til første

for (let i = tall.length-1; i >= 0; i--) {
    console.log(tall[i]);
    
    
}


tall.reverse().forEach(element => {
    console.log(element);
    
});


// 1/c

tall.map((v, i) => console.log(v, i));



 var summen = tall.reduce((a,b) => a+b)
 console.log(summen);
 



 // 1/d
 const sum = tall.reduce((acc, val) => acc + val, 0);


const snitt = sum / tall.length;

console.log("Sum:", sum);
console.log("Gjennomsnitt:", snitt);


// 2/a


function minVerdi(arr) {
    if (arr.length === 0) return undefined; 
  
    let min = arr[0]; 
  
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] < min) {
        min = arr[i]; 
      }
    }
  
    return min;
    
  }
  
  function maxVerdi(arr) {
    if (arr.length === 0) return undefined; 
  
    let max = arr[0]; 
  
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > max) {
        max = arr[i]; 
      }
    }
  
    return max;
  }
  
  console.log("Minste verdi:", minVerdi(tall)); 
console.log("Største verdi:", maxVerdi(tall)); 
  


// 2/B
 const kvadrater = []
for (let i = 0; i < tall.length; i++) {
    const kvadrat = tall[i] * tall[i];
    kvadrater.push(kvadrat)
}

console.log("kvadrater", kvadrater);


// 2/c

const partall = [];

for (let i = 0; i < tall.length; i++) {
    if (tall[i] % 2 === 0) {
        partall.push(tall[i])
    }
}

console.log("kun partall", partall);


// 2/d

function index(arr, målverdi) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === målverdi) {
            return i
        }
        
    }
    return -1;
}

console.log(index(tall, 8));   
console.log(index(tall, 100)); 


// 2/e
let dep = []

for (let i = 0; i < tall.length; i++) {
let finnes = false;

for (let o = 0; o < dep.length; o++) {
    if (tall[i] === dep[o]) {
        finnes = true
        break
    }
    
}
if (finnes === false) {
    dep.push(tall[i])
}
}
console.log(dep);


// utfordring
const kara = [67, 41, 69, 88, 100, 53, 79, 95]

const maks = Math.max(...kara);
const min = Math.min(...kara);
const sur = kara.reduce((acc, verdi) => acc + verdi, 0);
const gjennomsnitt = sum / tall.length;

console.log("største verdi", maks);
console.log("minste verdi", min);


console.log("Gjennomsnitt:", gjennomsnitt);






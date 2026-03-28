const total = document.querySelector('.total');



let empty = "                  ";
const array = [
{name: "    Abdulrazak", age: 22}, 
{name: "Salihu", age: 20},
{name: "Mikaila", age: 18},
{name: "Aisha", age: 14},
{name: "Ibrahim", age: 10}, 
{name: "Yusuf", age: 8}, 
{name: "Usman", age: 7},
{name: "Abubkar", age: 5}, 
{name: "Shafi'u", age: 4}, 
{name: "Fadimatu", age: 2},

];
array.sort();
const totalAge = array.reduce((acc, cur) => {
    return acc + cur.age
},  0);

document.querySelector('.total-age').innerHTML += `Total age: ${totalAge}`;

const great = array.filter((fil) => fil.age >= 10);
const less = array.filter((fil) => fil.age <= 10);


great.forEach((list) => {
    document.querySelector('.great-age').innerHTML += `
    <li>name__ ${list.name}, age__ ${list.age}</li>
    `;
})

less.forEach((list) => {
    document.querySelector('.less-age').innerHTML += `
       <li>name__ ${list.name}, age__ ${list.age}</li>
    `;
})




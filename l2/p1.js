// const person={key:"Hello"};
// console.log(person.key)
// person.key="Bye";
// console.log(person.key)

// const arr=["html","css","js"]
// console.log(arr)
// arr.push("Pyhton")
// console.log(arr)


const Sales="Totyota";

function carType(name){
    return name ==="Honda"?name:"Sorry we dont sell this car";
}
const car= { carn :"City",getCar:carType("Honda"),Special:Sales}

console.log(car.carn)
console.log(car.getCar)
console.log(car.Special)



const color=["Red","Black","White"]


color.forEach((i,A)=>console.log(i,A))

//for in loop
for(const i in color){
    console.log(i,color[i])
}

//const user={name:"Rabins",age:25,Hobby:"Coding"}


for(const i of color){
    console.log(i)
}

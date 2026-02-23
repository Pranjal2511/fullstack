import { useCallback } from "react";

function greet(){
    console.log("Welcome");

}
function execute(fn){
    fn()
}
execute(greet());

//MAP

const number=[1,2,3];
const nwenumber = number.map(n => n*2)
console.log(nwenumber)

//filter

const newnum=number.filter((n => n%2==0))
console.log(newnum);

//spread

const n=[...number,5]
console.log(n)

import './App.css'

import EventTodo from './EventToDo'
 import Counter from './Counter'
//import { useEffect } from "react";

function App() {
  //useEffect(()=>{console.log("Count upfated")},[count])
  return (
    <>
      
      <EventTodo name="Monitor" />
      <Counter />
    </>
  );
}

export default App;

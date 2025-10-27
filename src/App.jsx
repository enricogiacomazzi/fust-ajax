import { useState, useEffect } from 'react'
import './App.css'


function Popup() {
  const [toggle, setToggle] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log('toggle');
      setToggle(t => !t);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log('popup destroy');
    }
  }, []);

  return (
    <h1 className={toggle ? 'popup' : 'popup-none'}>ciao!</h1>
  )
}


function App() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  // function qualcosa() {
  //   setCount(count + 2);
  //   console.log('ciao');
  // }

  // qualcosa();

  useEffect(() => {
    console.log('useEffect');
  }, [count2, count]);


  return (
    <>
      <h2>{count} - {count2}</h2>
      <button onClick={() => setCount(count + 1)}>add</button>
      <button onClick={() => setCount2(count2 + 1)}>add 2</button>
      {count < 5 && <Popup />}
    </>
  )
}

export default App

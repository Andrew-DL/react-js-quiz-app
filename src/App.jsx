import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  function gradeAnswer(e) {
      e.preventDefault()  
      console.log(e)
      if(e.target[2].checked){
          alert(":D")
      } else {
          alert("D:")
      }
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Pop Quiz!</h1>
      <div className="question">
          <form onSubmit={gradeAnswer}>
              <h3>Who will win the Mayorral Election in NYC?</h3>
              <input type="radio" id="a1" name="answers"/>  
              <label htmlFor="a1">Andrew Cuomo</label><br/>  
              <input type="radio" id="a2" name="answers"/>
              <label htmlFor="a2">Curtis Sliwa</label><br/>
              <input type="radio" id="a3" name="answers"/>
              <label htmlFor="a3">Zohran Mamdani</label><br/><br/>
              <input type="submit" value="Submit Answer"/>
          </form>
          <h4>xD</h4>
      </div>
    </>
  );
}

/*terms to make flash cards out of:
*terminal condition
*/

export default App;

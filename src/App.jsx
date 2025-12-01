import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Quiz from './Quiz.jsx';

function App() {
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
      <Quiz />  
    </>
  );
}

/*terms to make flash cards out of:
*terminal condition
*/

export default App;

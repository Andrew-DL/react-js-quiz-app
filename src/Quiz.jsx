import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function Quiz() {
    const [count, setCount] = useState(0);
    const [answer, setAnswer] = useState('');

    let testQuestion = [{
        Q: "Who won the mayoral election in New York City?",
        C: "Zohran Mamdani",
        I1: "Andrew Cuomo",
        I2: "Curtis Sliwa",
        I3: "Amelia Pardo"
    }]

    function scrambleAnswers(question) {
        
    }

    function gradeAnswer(e) {
        e.preventDefault();
        console.log(e);
        let answers = [];
        let correctAnswer = '';
        for(let i = 0; i < 4; i += 1) {
            //console.log(e.target[i], e.target[i].nextSibling.textContent)
            //answers.push(e.target[i].nextSibling.textContent)
            if (e.target[i].nextSibling.textContent === testQuestion[0]["C"]) {
                console.log(e.target[i].nextSibling.textContent, testQuestion[0]["C"])
                correctAnswer = e.target[i]
                //setAnswer('Nicely done!! You found the correct answer!');
                break;
            } else {
                setAnswer('Try again, idiot.');
            }
        }

        if (correctAnswer.checked == true) {
            setAnswer('Nicely done!! You found the correct answer!')
        }
        /*e.target.forEach(function(input, index) {
            console.log(input, index)
        })*/
        /*if(e.target[2].checked == true && === testQuestion[0]['C']){
            setAnswer('Nicely done!! You found the correct answer.')
            //alert(":D")
        } else {
            setAnswer('Try again, idiot.')
            //alert("D:")
        }*/
    }

    return (
        <>
            <div className="question">
                <form onSubmit={gradeAnswer}>
                    <h3>{testQuestion[0]['Q']}</h3>
                    <input type="radio" id="a1" name="answers"/>
                    <label htmlFor="a1" data-testid="answers">{testQuestion[0]['I1']}</label><br/>
                    <input type="radio" id="a2" name="answers"/>
                    <label htmlFor="a2" data-testid="answers">{testQuestion[0]['I2']}</label><br/>
                    <input type="radio" id="a3" name="answers"/>
                    <label htmlFor="a3" data-testid="answers">{testQuestion[0]['C']}</label><br/>
                    <input type="radio" id="a4" name="answers"/>
                    <label htmlFor="a4" data-testid="answers">{testQuestion[0]['I3']}</label><br/>
                    <br/>
                    <input type="submit" value="Submit Answer"/>
                </form>
                <h4>{answer}</h4>
            </div>
       </>
    )
}
    
export default Quiz;

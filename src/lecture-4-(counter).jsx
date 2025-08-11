import { useState } from "react"

export default function Batsment(){
    const [run, setRuns]= useState(0);

    const [sixes, setSixes]= useState(0);

// arrow function
const handleSingle= () => {
    const updateRuns = run + 1;
    setRuns(updateRuns);
}
const handleFour= () => {
    const updateRuns = run + 4;
    setRuns(updateRuns);
}
const handleSix= () => {
    const updateRuns = run + 6;
    const updateSixs = sixes + 1;
    setSixes(updateSixs);
    setRuns(updateRuns);
}
return(
        <div>
            <h3>Player: Batsment</h3>
            <p><small>Six : {sixes}</small></p>
            {
                run > 50 && <p>Your Score is : 50</p>
            }
            {
                run > 100 && <p>Your Score is : 100</p>
            }
            <h1>Score: {run}</h1>
            <button onClick={handleSingle}>single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}
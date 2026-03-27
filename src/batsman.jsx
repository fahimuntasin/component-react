import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0)

    const handleSingle = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }

    const handleSix = () => {
        const updatedRuns = runs + 6;
        setRuns(updatedRuns)
    }
    const handleFour = () => {
        const updatedRuns = runs + 4;
        setRuns(updatedRuns)
    }
    return (
        <div className="card">
            <span className="badge">🏏 Player</span>
            <h1>Bangladesh</h1>
            <p>National Cricket Team</p>

            {

                runs > 50 && <p  >Your score : 50</p>


            }


            <h1>Score:{runs} </h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>six</button>
        </div>
    )
}
import { useState } from 'react'

import Cards from "./Cards.jsx"
import Score from "./Score.jsx"

export default function Memory() {
    const [memoArray, setMemoArray] = useState([])
    const [bestScore, setBestScore] = useState(0)
    const [countTemp, setCountTemp] = useState(0)

    const currentScore = memoArray.length;

    if(bestScore < countTemp){
        setBestScore(countTemp)
    }

    return(
        <>
            <Score currentScore={currentScore} bestScore={bestScore} />
            <Cards memoArray={memoArray} setMemoArray={setMemoArray} setCountTemp={setCountTemp}/>
        </>
    )

}
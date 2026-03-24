import { useEffect, useState } from 'react'

import style from "../Styles/Score.module.css"


export default function Score({currentScore, bestScore}){
   


    return(
        <div className={style.scoreSection}>
            <div className={style.Score}>{"Current Score: " + currentScore}</div>
            <div className={style.Score}>{"Best Score: " + bestScore}</div>
        </div>
    )

}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import style from './Styles/index.module.css'
import Memory from './Components/Memory.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1 className={style.title} >Memory Game</h1>
    <p className={style.paragraf} >Try to remember as many cards as possible by clicking each one only once.</p>
    <p className={style.paragraf} >Clicking the same card twice will reset your score.</p>
    <p className={style.paragraf} >Your best score records the number of cards you clicked once in a row.</p>
    <Memory />
  </StrictMode>,
)

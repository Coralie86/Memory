import { useEffect, useState } from 'react'

import style from "../Styles/Cards.module.css"

export default function Cards({memoArray, setMemoArray, setCountTemp}) {
    const [pokemonList, setPokemonList] = useState([])
    useEffect(() => {
        let ignore = false;

        async function fetchData() {
            const promise = await fetch("https://pokeapi.co/api/v2/pokemon");
            const response = await promise.json();
            if(!ignore){
                setPokemonList(response.results.map(pokemon => pokemon.name))
            }
        }
        fetchData();
        return () => {
            ignore = true;
        }
        
    }, [])

    function suffleArray(arr){
        let j = 0;
        let temp = arr[j];

        for(let i = arr.length -1; i>0; i--){
            j = Math.floor(Math.random() * i);
            temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
        return arr
    }

    function handleClick(e){        
        const targetId = e.currentTarget.id;

        setMemoArray((prevMemoArray) => {
            if(!prevMemoArray.includes(targetId)){
                return ([...prevMemoArray, targetId]);
            } else {
                setCountTemp(prevMemoArray.length)
                return []
            }
        })
        
        const newArr = [...pokemonList];
        setPokemonList(suffleArray(newArr)); 
    }
    
    return(
        <section className={style.cardSection}>
            {pokemonList.map(pokemon => {
                return (
                    <Card key={pokemon} pokemon={pokemon} onClick={handleClick}/>
                )
            })}
        </section>
        
    )

}

function Card({pokemon, onClick}){
    const [image, setImage] = useState([]);

    useEffect(() => {
        let ignore = false;
        
        async function fetchImage(pokemon){
            let promise = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
            const response = await promise.json();
            if(!ignore){
                setImage(response.sprites.front_default)
            }
        }                 
        fetchImage(pokemon);
        
        return () => {
                ignore = true;
            }
        
        }, [pokemon]) 

    return(
        <div id={pokemon} className={style.card} onClick={onClick}>
            <img src={image} />
            <h1 >{pokemon}</h1>
        </div>
    )
}

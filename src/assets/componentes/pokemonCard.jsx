import React from 'react'
import {useState} from 'react'

export default function PokemonCard({pokemonData}){
    // CORRECCIÓN CLAVE: Usar corchetes [] para desestructurar el arreglo de useState
    const [isShiny, setIsShiny] = useState(false)
    
    if(!pokemonData){
        return <h1>cargando pokemon....</h1>
    }
    
    return (
        <div className='bg-white rounded-lg shadow-lg p-4 flex flex-col items-center'>
            
            <img src={isShiny ? pokemonData.sprites.front_shiny : pokemonData.sprites.front_default}
                alt={pokemonData.name} 
                className='w-24 h-24 mb-2' 
            />
            
            <h2 className='text-xl font-semibold capitalize'>
                {pokemonData.name}
            </h2>
            <p className='text-sm'>ID: {pokemonData.id}</p>
            
            <button 
                className='mt-2 bg-blue-800 rounded-lg p-2 text-white hover:bg-blue-600 transition-colors duration-300' // Agregué estilos de Tailwind para el botón
                onClick={() => setIsShiny(!isShiny)}> 
                
                {/* Opcional: Cambiar el texto del botón para hacerlo más descriptivo */}
                {isShiny ? 'Ver Normal' : 'Ver Shiny'} 
            </button>
        </div>
    )
}
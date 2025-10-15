import { useEffect, useState } from 'react'
import PokemonCard from './assets/componentes/pokemonCard'

function App() {
  // 1. Estado inicializado como un arreglo vacío []
  const [pokemonData, setPokemonData] = useState([])
  const BASE_URL = "https://pokeapi.co/api/v2/pokemon/"

  const fetchPokemons = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}${id}`) 
      const data = await response.json() 
      
      // 2. Acumular data: usa la función de flecha para agregar el nuevo Pokémon
      setPokemonData(prevpokemondata => [...prevpokemondata, data]) 
      
    } catch (error) {
      console.error("ERROR EN FETCH DE POKEMONS", error)
    } 
  }
  
  // 3. Crear función para obtener todos los Pokémon
  const fetchAllPokemons = () => {
      for (let i = 0; i <= 19; i++) 
      {
          fetchPokemons(i);
      }
  }

  useEffect(() => {
    // 4. Llamar a la función que trae todos los Pokémon
    fetchAllPokemons()
  }, [])

 // En tu archivo App.jsx

return (
    // Reemplaza el <></> por un <div> que contiene TODO el contenido
    // y aplica las clases de fondo (bg-blue-100) y altura (min-h-screen)
    <div className='min-h-screen bg-pink-100'> 
        
        <h1 className='text-4xl font-semibold text-center my-6'>POKE API DEMO</h1>        
        <div className='px-4'>
            
            {/* 5. Renderizar con .map() */}
            {pokemonData.length === 0 ? (
                <h2 className='text-2xl text-center'>Cargando Pokémon...</h2>
            ) : (
                // Asegúrate que estas clases de grid estén en este <div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4'>
                    {pokemonData.map((pokemon) => (
                        <PokemonCard 
                            key={pokemon.id}
                            pokemonData={pokemon} 
                        />
                    ))}
                </div>
            )}
        </div>
    </div> // CIERRA AQUÍ
)
}

export default App
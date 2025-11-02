import { useEffect, useState } from "react";
import "./index.css"
import { Pokemoncard } from "./PokemonCard";
export const Pokemon = () => {

    const [pokemonData, setPokemonData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

    const fetchData = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();
            // console.log(data);

            const detailedPokemonData = data.results.map(async (currPokemon) => {
                const res = await fetch(currPokemon.url);
                const data = await res.json();
                // console.log(data);
                return data;


            });
            const allPokemonData = await Promise.all(detailedPokemonData);
            console.log(allPokemonData);
            setPokemonData(allPokemonData);
            setLoading(false);



        } catch (error) {
            console.log(error);
            setLoading(false);
            setError("Something went wrong!", error);

        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    // Search Functionality
    const filteredPokemonData = pokemonData.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    
    

    if (loading) {
        return <h2>Loading...</h2>
    }
    if (error) {
        return <h2>{error}</h2>
    }

    return (
        <>
            <section className="container">
                <header>
                    <h1>Lets Catch Pokemon</h1>
                </header>
                <div className="pokemon-search">
                    <input type="text" placeholder="Search Pokemon..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} />

                </div>
                <div>
                    <ul className="cards">
                        {
                            filteredPokemonData.map((currPokemon) => {
                                return (
                                    <Pokemoncard key={currPokemon.id} pokemon={currPokemon} />
                                )
                            })
                        }

                    </ul>
                </div>
            </section>
        </>
    )
}   
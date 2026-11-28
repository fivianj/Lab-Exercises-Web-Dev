const pokemonColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#ea7ce8',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

//dom elements
const container = document.querySelector('#pokemon-container');
const loader = document.querySelector('#loader');
const message = document.querySelector('#message');
const searchInput = document.querySelector('#search');

let allPokemons = [];

container.classList.add('pokemon-container');

//make a card for each pokemon
const createCard = (pokemon) => 
{
  const card = document.createElement('div');
  card.classList.add('pokemon-card');

  //name
  const name = document.createElement('h3');
  //make name captialized
  name.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  //images
  const image = document.createElement('img');
  image.src = pokemon.image;
  image.alt = pokemon.name;

  //types
  const types = document.createElement('div');
  types.classList.add('pokemon-types');
  pokemon.types.forEach((type) => 
  {
    const badge = document.createElement('span');
    badge.classList.add('pokemon-type');
    badge.style.backgroundColor = pokemonColors[type];
    type = type.toUpperCase();
    badge.textContent = type;
    types.appendChild(badge);
  });

  card.append(name, image, types);
  return card;
};

//show list of pokemon
const showPokemons = (pokemons) => 
{
  container.innerHTML = '';

  if (pokemons.length === 0) 
  {
    message.textContent = 'No Pokémon matched your search.';
    message.style.display = 'block';
    return;
  }

  message.style.display = 'none';
  pokemons.forEach((pokemon) => container.appendChild(createCard(pokemon)));
};

// Get the first 25 Pokémon from the API
const fetchPokemons = async () => 
{
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=25');
    const data = await response.json();

    //get image
    const details = await Promise.all(
      data.results.map((item) => fetch(item.url).then((res) => res.json())));

    //get only info we want
    allPokemons = details.map((pokemon) => ({
      name: pokemon.name,
      image: pokemon.sprites.other['official-artwork'].front_default,
      types: pokemon.types.map((t) => t.type.name),
    }));

    showPokemons(allPokemons);
  } 
  catch (error) 
  {
    message.textContent = 'Something went wrong. Please try again.';
    message.style.display = 'block';
  } 
  finally 
  {
    //hide loading gif
    loader.style.display = 'none';
  }
};

//filter pokemon as user types
searchInput.addEventListener('input', () => 
{
  const query = searchInput.value.trim().toLowerCase();

  const matches = allPokemons.filter(
    (pokemon) =>
    pokemon.name.includes(query) ||
    pokemon.types.some((type) => type.includes(query))
  );

  showPokemons(matches);
});

fetchPokemons();
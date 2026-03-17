const API_KEY = "640ef189";

const movies = [

"Deadpool",
"Salaar",
"Animal",
"Saiyaara",
"Chhaava",
"Lucky Bhaskar",
"Maharaja",
"Ms dhoni",
"Interstellar",
"Inception",
"The Dark Knight",
"Fighter",
"John Wick",
"They Call Him OG",
"Laapata ladies",
"aavesham",
"Leo",
"Master",
"Ekaki",
"83",
"Jersey",
"Mahavatar Narsimha",
"Hey Sinamika(Hindi)",
"Alice in borderland",
"jujutsu Kaisen",
"Mardaani 2",
"Taskaree",
"Malang",
"Amaran",


];

const container = document.getElementById("movieContainer");

async function loadMovies(){

container.innerHTML="";

for(let movie of movies){

try{

let response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${API_KEY}`);

let data = await response.json();

if(data.Response !== "False"){
createMovieCard(data);
}

}catch(error){

console.log("Error:", movie);

}

}

}

function createMovieCard(movie){

let card=document.createElement("div");

card.classList.add("movie-card");

card.innerHTML=`

<img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}">

<div class="movie-info">

<h3 class="movie-title">${movie.Title}</h3>

<p>${movie.Genre} • ${movie.Year}</p>
<p class="imdb">⭐ IMDb: ${movie.imdbRating}</p>

<div class="stars">

<span>★</span>
<span>★</span>
<span>★</span>
<span>★</span>
<span>★</span>

</div>

</div>

`;

container.appendChild(card);

addRating(card);

}

function addRating(card){

const stars = card.querySelectorAll(".stars span");

stars.forEach((star,index)=>{

star.addEventListener("click",()=>{

stars.forEach((s,i)=>{

s.style.color = i <= index ? "gold" : "gray";

});

});

});

}

loadMovies();
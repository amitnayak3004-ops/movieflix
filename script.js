const API_KEY = "640ef189";

const movies = [

"Squid Game",
"Dhurandhar",
"Game of Thrones",
"zindagi na milegi dobara",
"Spider-Man No Way Home",
"ae dil hai mushkil",
"Stranger Things",
"Kill",
"Pathaan",
"You",
"kurukshetra",
"Godzilla",
"Jurassic Park",
"Oppenheimer",

"Lucifer",
"kabir singh",
"Money Heist",
"Tourist Family",
"Laila Majnu",
"They Call Him OG",
"Tere Ishk Mein",
"yeh jawaani hai deewani",
"chichhore",
"raid 2",
"Single Papa",
"The Conjuring",
"uncharted",
"Mirzapur",
"Tumbbad",
"Pushpa The Rise",
"The Nun",
"Marco"
];

const container = document.getElementById("movieContainer");

async function loadMovies(){

container.innerHTML="";

for(let movie of movies){

let response = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${API_KEY}`);

let data = await response.json();


if(data.Response !== "False"){
    createMovieCard(data);
}
}
}

function createMovieCard(movie){

if(movie.Response === "False"){
return;
}

let card=document.createElement("div");

card.classList.add("movie-card");

card.innerHTML=`

<img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}">

<div class="movie-info">

<h3 class="movie-title">${movie.Title}</h3>

<p>${movie.Year}</p>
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

star.addEventListener("click",(e)=>{

e.stopPropagation();

stars.forEach((s,i)=>{

s.style.color = i <= index ? "gold" : "gray";

});

});

});

}

function openModal(movie){

document.getElementById("movieModal").style.display="flex";

document.getElementById("modalPoster").src=movie.Poster;

document.getElementById("modalTitle").innerText=movie.Title;

document.getElementById("modalGenre").innerText="Genre: "+movie.Genre;

document.getElementById("modalYear").innerText="Year: "+movie.Year;

document.getElementById("modalPlot").innerText=movie.Plot;

}

document.querySelector(".close").onclick=function(){

document.getElementById("movieModal").style.display="none";

};

async function searchMovies(){

let search=document.getElementById("searchInput").value;

let response = await fetch(`https://www.omdbapi.com/?t=${search}&apikey=${API_KEY}`);

let data = await response.json();

container.innerHTML="";

createMovieCard(data);

}


loadMovies();
function openTrailer(title){

let query = title + " official trailer";

let youtubeURL = `https://www.youtube.com/results?search_query=${query}`;

window.open(youtubeURL, "_blank");

}
function filterMovies(genre){

const cards = document.querySelectorAll(".movie-card");

cards.forEach(card => {

let text = card.innerText;

if(genre === "All" || text.includes(genre)){
card.style.display="block";
}else{
card.style.display="none";
}

});

}
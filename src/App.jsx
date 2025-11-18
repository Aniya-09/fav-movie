import React from 'react'
import MovieCard from './components/MovieCard'


const movies = [
{
title: 'The Shawshank Redemption',
genre: 'Drama',
reason: 'A powerful story of hope and friendship, with beautifully written characters and an unforgettable ending.'
},
{
title: 'Inception',
genre: 'Sci-Fi/Thriller',
reason: 'Mind-bending storytelling with spectacular visuals and a brilliant score — every rewatch reveals a new detail.'
},
{
title: 'The Grand Budapest Hotel',
genre: 'Comedy/Drama',
reason: 'Wes Anderson\'s whimsical style, perfect production design, and dry humor make this endlessly rewatchable.'
},
{
title: 'Spirited Away',
genre: 'Animation/Fantasy',
reason: 'A magical, emotional journey with breathtaking animation and imaginative world-building.'
}
]


export default function App() {
return (
<div className="container">
<header className="header">
<h1>My Favorite Movies</h1>
<p className="tagline">Movies That Inspired Me</p>
</header>


<section className="intro">
<p>
I love movies because they let me travel to different worlds, feel deeply, and reflect on life.
I enjoy character-driven dramas, imaginative sci-fi, and well-crafted animation.
</p>
</section>


<section className="movies">
{movies.map((m) => (
<MovieCard key={m.title} movie={m} />
))}
</section>


<section className="preferences">
<h2>My Movie Preferences</h2>
<ul>
<li><strong>Favorite genres:</strong> Drama, Sci-Fi, Animation</li>
<li><strong>Favorite director:</strong> Christopher Nolan (honourable mention: Hayao Miyazaki, Wes Anderson)</li>
<li><strong>How often I watch:</strong> Weekly movie nights</li>
</ul>
</section>


<footer className="footer">
<p>Made with ❤️ using React + Vite</p>
</footer>
</div>
)
}
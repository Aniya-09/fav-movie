import React from 'react'


export default function MovieCard({ movie }) {
return (
<article className="movie-card">
<div className="poster">🎬</div>
<div className="movie-info">
<h3 className="movie-title">{movie.title}</h3>
<p className="movie-genre"><em>{movie.genre}</em></p>
<p className="movie-reason">{movie.reason}</p>
</div>
</article>
)
}
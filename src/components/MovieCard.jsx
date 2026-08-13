import React, { useState } from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <Link to={`/movies/detail/${movie.id}`}>
        <Card
          className="max-w-sm"
          imgAlt="Meaningful alt text for an image that is not purely decorative"
          imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        >
          <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {movie.title}
          </h5>
          <p className="font-normal text-gray-700 dark:text-gray-400">
            {isExpanded ? movie.overview : movie.overview.slice(0, 90)}

            {movie.overview.length > 90 && (
              <span
                onClick={toggleText}
                className="text-blue-500 cursor-pointer ml-2"
              >
                {isExpanded ? "See less..." : "See more..."}
              </span>
            )}
            {/* {movie.overview.slice(0, 70)} */}
          </p>
          <div className="bg-dark text-white">
            <span className="me-3">
              <i className="fa-regular fa-star"></i> {movie.vote_average}
            </span>
            <span className="me-3">
              <i className="fa-regular fa-calendar me-2"></i>
              {movie.release_date}
            </span>
          </div>
        </Card>
      </Link>
    </div>
  );
};

export default MovieCard;

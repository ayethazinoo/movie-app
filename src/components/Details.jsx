/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Card , Spinner} from "flowbite-react";
import { api, api_key } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { selectMovie, removeSelectMovie } from "../redux/action/movies";

const Details = () => {
  const navigate = useNavigate();
  const {id} = useParams();
  const dispatch = useDispatch();

  const movieDetail = async () => {
    const res = await api.get(`/movie/${id}?api_key=${api_key}`);

    dispatch(selectMovie(res.data));
  };

  useEffect(() => {
    if(id){
      movieDetail();
    }
    
    return ()=> dispatch(removeSelectMovie())
  }, []);
  let movie = useSelector((state) => state.movies.movie)
  
  return (
    <div className="max-w-lg mx-auto">
      <div>
        <span style={{ fontSize: "20px" }} onClick={() => navigate("/")}>
          <i class="fa-solid fa-angle-left"></i>Back
          
        </span>
      </div>
      <div>
        {JSON.stringify(movie) == {} ? 
        <div className="text-center">
          <h1><Spinner aria-label="Extra large spinner example" size="xl" />.</h1>
        </div>
        :
        <Card
          className="max-w-lg"
          imgAlt="Meaningful alt text for an image that is not purely decorative"
          imgSrc={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        >
          <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {movie.title}
          </h5>
          <p className="font-normal text-gray-700 dark:text-gray-400">
            {movie.overview}
          </p>
          <div className="bg-dark text-white">
            <span className="me-3">
              <i className="fa-regular fa-star"></i> {movie.vote_average}
            </span>
            <span className="me-3">
              <i className="fa-regular fa-calendar me-2"></i>
              {movie.release_date}
            </span>
            <span className="me-3">
              <i class="fa-solid fa-users me-2"></i>
              {movie.popularity}
            </span>
          </div>
        </Card>
        }
        
      </div>
    </div>
  );
};

export default Details;

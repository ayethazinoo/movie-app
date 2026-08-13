import React, { useRef } from "react";
import { Navbar, TextInput } from "flowbite-react";
import { Link } from "react-router";
import { api, api_key } from "../api/api";
import { useDispatch } from "react-redux";
import { fetchMovie } from "../redux/action/movies";

const Header = () => {
  const movieName = useRef();
  const dispatch = useDispatch();

  const searchMovie = async () => {
    if (movieName.current.value !== "") {
      const res = await api.get(
        `/search/movie?query=${movieName.current.value}&api_key=${api_key}`,
      );
      dispatch(fetchMovie(res.data.results));
    } else {
      const res = await api.get(`/movie/now_playing?api_key=${api_key}`);
      dispatch(fetchMovie(res.data.results));
    }
  };
  return (
    <div>
      <Navbar fluid rounded>
        <Link to="/">
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Code-Lab Movie Channel
          </span>
        </Link>
        <div className="flex md:order-2">
          <form className="flex me-2">
            <TextInput placeholder="Search..." ref={movieName} />
            <input
              type="button"
              value="Search"
              className="text-white ms-2"
              onClick={() => searchMovie()}
            />
          </form>
        </div>
      </Navbar>
    </div>
  );
};

export default Header;

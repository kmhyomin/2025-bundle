import React from "react";
// React는 **자동적**으로 class component의 render method를 실행함.
import axios from "axios";
import Movie from '../components/Movie.js';
import "./Home.css"


class Home extends React.Component{
 state = {
  isLoading  : true,
  movies : []
 };
  getMovies = async () =>{
    const {
      data: {
        data: {movies}
        }
      } = await axios.get(
        "https://yts.mx/api/v2/list_movies.json?sort_by=rating"
      );
    // async await는 js에게, getMovies function에게 시간이 필요하고, 우린 그걸 기다려야만 한다는 것을 말함
    this.setState({movies, isLoading  : false});
    
  }
  componentDidMount() {
    this.getMovies();
  }

  render(){
    const {isLoading , movies} = this.state;
    return (
      <section className="container">
        {isLoading  
            ? <div className="loader">
              <span className="loader_text_">
                wait a second...
              </span>
            </div>
            : <div className="movies">
                {
                  movies.map(movie => (
                      <Movie 
                        key={movie.id}
                        id={movie.id}
                        year={movie.year}
                        title={movie.title}
                        summary={movie.summary}
                        poster={movie.medium_cover_image}
                        genres = {movie.genres}
                      />
                ))}
            </div>
        }
      </section>
    );
  }

}

export default Home;
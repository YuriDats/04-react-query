import css from "./App.module.css";
import SearchBar from "../SearchBar/SearchBar";
import fetchMovies from "../../services/movieService";
import type { Movie } from "../../types/movie";
import { useState } from "react";
import Loader from "../Loader/Loader";
import MovieModal from "../MovieModal/MovieModal";
import MovieGrid from "../MovieGrid/MovieGrid";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import toast from "react-hot-toast";
import ReactPaginate from "react-paginate";
import { useEffect } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

export default function App() {

    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

    const [page, setPage] = useState<number>(1);
    const [query, setQuery] = useState<string>("")

    const { data, isLoading, isError, isSuccess} = useQuery({
      queryKey: ["movies", query, page] ,
      queryFn:  () => fetchMovies(query, page),
      enabled: query !== "",
      placeholderData: keepPreviousData
    })

  useEffect(() => {
    if (isSuccess && data?.results.length === 0){
      toast("No movies for your request.")
    }
  }, [data, isSuccess])

    const handleSearch  = (searchQuery:  string) => {
      setQuery(searchQuery);
      setPage(1)
    };

    const resultsCount = data?.results?.length ?? 0

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {data && data.total_pages > 1 && (
        <ReactPaginate
          pageCount={data.total_pages ?? 0}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {resultsCount > 0 && (
        <MovieGrid onSelect={setSelectedMovie} movies={data!.results} />
      )}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

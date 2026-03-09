import React from "react";
import { useQuery } from "@tanstack/react-query";

import {
fetchTrendingMovies,
fetchTopRatedMovies,
fetchPopularMovies
} from "../api/tmdb";

import HeroBanner from "../components/HeroBanner";
import MovieRow from "../components/MovieRow";
import LoadingSkeleton from "../components/LoadingSkeleton";

const Home = ()=>{

const {data:trending,isLoading} = useQuery({
queryKey:["trending"],
queryFn:fetchTrendingMovies
});

const {data:topRated} = useQuery({
queryKey:["topRated"],
queryFn:fetchTopRatedMovies
});

const {data:popular} = useQuery({
queryKey:["popular"],
queryFn:fetchPopularMovies
});

if(isLoading) return <LoadingSkeleton/>

return(

<div>

<HeroBanner movie={trending?.[0]} />

<MovieRow title="🔥 Trending Movies" movies={trending}/>

<MovieRow title="⭐ Top Rated" movies={topRated}/>

<MovieRow title="🎬 Popular Movies" movies={popular}/>

</div>

);

};

export default Home;
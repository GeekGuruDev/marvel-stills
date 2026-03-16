export interface Still {
  id: string;
  movieId: string;
  imageUrl: string;
  likes: number;
}

export interface MovieInfo {
  id: string;
  title: string;
  year: number;
}


export type AppState = {
  stills: Still[];
  movies: MovieInfo[];
};

import { Injectable, signal } from '@angular/core';
import { inject } from '@angular/core';
import { SearchResults, MovieResults, Moviedetails } from './models/moviedetails.interface';
import { HttpClient } from '@angular/common/http';
import { take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OmdbApiService {
  public movie = signal<Moviedetails | null>(null);
  public movies = signal<MovieResults[]>([]);
  totalResults = signal(0);
  currentPage = signal(1);
  currentTitle = signal('');

  private _http = inject(HttpClient);

  private _baseUrl = "https://www.omdbapi.com/";
  private _apiKey = "ac691a5";
  
  getMovie(id: string) {
    const url = `${this._baseUrl}?i=${id}&apikey=${this._apiKey}`;

    this._http.get<Moviedetails>(url)
      .pipe(take(1))
        .subscribe(data => {
          this.movie.set(data);
        })
  }

  getMovies(title: string, page: number = 1) {
  const url = `${this._baseUrl}?s=${title}&apikey=${this._apiKey}&page=${page}`;
  this.currentTitle.set(title);
  this._http.get<SearchResults>(url)
    .pipe(take(1))
    .subscribe(data => {
      this.movies.set(data.Search);
      this.totalResults.set(Number(data.totalResults));
    });
  }

  Search(title: string) {
    this.currentTitle.set(title);
    this.currentPage.set(1);
    this.getMovies(title, 1);
  }
  
}



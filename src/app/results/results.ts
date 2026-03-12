import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OmdbApiService } from '../omdb-api-service';

@Component({
  selector: 'app-results',
  imports: [RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  movieService = inject(OmdbApiService);
  
  searchTitle = signal('');

  totalPages = computed(() =>
    Math.ceil(this.movieService.totalResults() / 10)
  );

  nextPage() {
    if (this.movieService.currentPage() < this.totalPages()) {
      this.movieService.currentPage.update(p => p + 1);
      this.movieService.getMovies(this.movieService.currentTitle(), this.movieService.currentPage());
    }
  }

  prevPage() {
    if (this.movieService.currentPage() > 1) {
      this.movieService.currentPage.update(p => p - 1);
      this.movieService.getMovies(this.movieService.currentTitle(), this.movieService.currentPage());
    }
  }
}

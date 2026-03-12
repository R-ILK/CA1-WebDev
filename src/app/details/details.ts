import { Component, inject, input } from '@angular/core';
import { OmdbApiService } from '../omdb-api-service';


@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  movieService = inject(OmdbApiService);

  protected id = input.required<string>();


  ngOnInit() {
    let movieID=this.id();
    this.movieService.getMovie(movieID);
  }
}

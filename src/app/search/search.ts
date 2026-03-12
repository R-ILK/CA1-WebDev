import { Component } from '@angular/core';
import { OmdbApiService } from '../omdb-api-service';
import { inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  movieService = inject(OmdbApiService);
  protected title: string = '';
}

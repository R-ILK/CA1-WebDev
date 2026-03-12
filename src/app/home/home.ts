import { Component } from '@angular/core';
// import { Details } from '../details/details';
import { Search } from '../search/search';
import { Results } from '../results/results';

@Component({
  selector: 'app-home',
  imports: [Search, Results],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}

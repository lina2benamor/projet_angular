import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Filmservice } from '../service/filmservice';
import { Film } from '../model/film';

@Component({
  selector: 'app-add-film',
  imports: [FormsModule],
  templateUrl: './add-film.html',
})
export class AddFilm {
  film: Film = new Film();

  constructor(private filmservice: Filmservice, private router: Router) {}

  addFilm() {
    this.filmservice.addFilm(this.film).subscribe(() => {
      this.router.navigate(['/films']);
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { Filmservice } from '../service/filmservice';
import { Film } from '../model/film';

@Component({
  selector: 'app-films',
  imports: [],
  templateUrl: './films.html',
})
export class Films implements OnInit {
  Tfilms!: Film[];
constructor(private filmservice: Filmservice){}
  getallfilms(){
   this.filmservice.getFilms().subscribe(data => this.Tfilms=data);
}
  
  deleteFilm(id: number) {
    this.filmservice.deleteFilm(id).subscribe(() => {
      this.Tfilms = this.Tfilms.filter(film => film.id !== id);
    });
  }
  
  ngOnInit(): void {
    this.getallfilms();
  }

 
}

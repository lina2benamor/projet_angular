import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Film } from '../model/film';

@Injectable({
  providedIn: 'root',
})
export class Filmservice {
  api = "http://localhost:3000/films"
  constructor(private http : HttpClient) {} 
  getFilms() : Observable<Film[]> {
    return this.http.get<Film[]>(this.api);
  }
  
  addFilm(film: Film): Observable<Film> {
    return this.http.post<Film>(this.api, film);
  }
  
  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

}

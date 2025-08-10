import { Injectable } from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {CharacterModel} from '../../model/character.model';

@Injectable({
  providedIn: 'root'
})
export class GokuService {
  myUrl = "https://dragonball-api.com/api/characters?page=1&limit=10"
  constructor(private http: HttpClient) {

  }
  getData(): Observable<any>{
    return this.http.get<CharacterModel>(this.myUrl)
  }
  getDetailCharacter(id: string) {
    return this.http.get<any>(`https://dragonball-api.com/api/characters/${id}`)
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Users } from '../models/Users.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  APIURL: string = "http://localhost:8081/api/user/"

  constructor(private http: HttpClient) { }

  get(): Observable<any> {
    return this.http.get(this.APIURL);
  }

  save(user: Users): Observable<any> {
    return this.http.post(this.APIURL, user);
  }


  update(user: Users): Observable<any> {
    return this.http.put(this.APIURL, user);
  }

  getUser(id: number): Observable<any> {
    return this.http.get(`${this.APIURL}${id}`);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.APIURL}${id}`);
  }

}

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Sprint } from '../models/Sprint.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SprintService {

  APIURL = "http://localhost:8080/api/sprint/"

  constructor(
    private http: HttpClient
  ) { }

  get() : Observable<any> {
    return this.http.get(this.APIURL);
  }

  insert(sprint: Sprint) : Observable<any> {
    return this.http.post(this.APIURL, sprint)
  }

  update(sprint: Sprint) : Observable<any> {
    return this.http.put(this.APIURL, sprint)
  }

  delete(id: number) : Observable<any> {
    return this.http.delete(`${this.APIURL}${id}`)
  }

  getSpecific(id: number) : Observable<any> {
    return this.http.get(`${this.APIURL}${id}`)
  }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../models/Client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  APIURL: string = "http://localhost:8081/api/client/"

  constructor(private http: HttpClient) { }

  get(): Observable<any> {
    return this.http.get(this.APIURL);
  }

  insert(client: Client): Observable<any> {
    return this.http.post(this.APIURL, client);
  }

  update(client: Client): Observable<any> {
    return this.http.put(this.APIURL, client);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.APIURL}${id}`);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.APIURL}${id}`);
  }


}

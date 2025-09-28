import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Project } from '../models/Project.model';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  APIURL: string = "http://localhost:8080/api/project/"

  constructor(private http: HttpClient) { }

  get(): Observable<any> {
    return this.http.get(this.APIURL);
  }

  insert(project: Project): Observable<any> {
    return this.http.post(this.APIURL, project);
  }

  update(project: Project): Observable<any> {
    return this.http.put(this.APIURL, project);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.APIURL}${id}`);
  }

  // getSpecific(id: number): Observable<any> {

  // }

}

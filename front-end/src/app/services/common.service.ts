import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../enviroments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

   baseURL = environment.apiBaseUrl;
  constructor(private http: HttpClient) { }

  postData(route: string, Data: any = {}): Observable<any> {
    const currentUser = JSON.parse(String(localStorage.getItem('currentUser')));
    const token = currentUser ? currentUser.Token?.token || '' : '';
    const headers = new HttpHeaders();
    let body: any;

    // If Data contains a photo (file), use FormData
    if (Data.photo instanceof File) {
      body = new FormData();
      body.append('photo', Data.photo);
      body.append('Name', Data.Name);
      body.append('mobile', Data.mobile);   
      body.append('Address', Data.Address);
      body.append('skills', JSON.stringify(Data.skills));
      body.append('hobbies', Data.hobbies);
      // Add other fields as needed
      // Authorization header for FormData
      headers.append('Authorization', 'Bearer ' + token);
      return this.http.post<any>(this.baseURL + route, body, { headers });
    } else {
      // Regular JSON payload
      const otherHeader = headers.append('Authorization', 'Bearer ' + token);
      return this.http.post<any>(this.baseURL + route, Data, { headers: otherHeader });
    }
  }

  getData(route: String): Observable<any> {

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.get(this.baseURL + route, { headers })
  }
  deleteData(route: String): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.delete(this.baseURL + route, { headers })
  }
  updateData(route: String, data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put(this.baseURL + route, data, { headers });
  }
}

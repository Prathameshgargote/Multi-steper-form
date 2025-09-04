import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  COuntry_URL: string = `${environment.CountiURl}/countries/states`
  constructor(
    private _http: HttpClient
  ) { }

  fetchsateBycountry(country: string): Observable<any> {
    return this._http.post<any>(this.COuntry_URL, {
      country: country
    }).pipe(
    map(res=>{
      return res.data.states
    })
    )
  }
}

import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {Destination} from "../models/Destination";

const DESTINATION_API = 'https://localhost:5000/destination';

@Injectable({
  providedIn: 'root',
})
export class DestinationService {
  constructor(private http: HttpClient) {
  }

  create(destination: Destination, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('destination', JSON.stringify(destination));
    formData.append('image', image);

    return this.http.post(
      DESTINATION_API + '/create',
      formData
    ).pipe(
      catchError(this.handleError)
    );
  }

  update(destination_id: string, destination: Destination, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('destination', JSON.stringify(destination));
    formData.append('image', image);

    return this.http.put(
      DESTINATION_API + `/update/${destination_id}`,
      formData
    ).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any): Observable<any> {
    console.error('An error occurred:', error);
    return throwError(error); // Return an observable emitting the error
  }


  get_all(): Observable<any> {
    return this.http.get(
      DESTINATION_API + '/all'
    )
  }

  get_offers(): Observable<any> {
    return this.http.get(
      DESTINATION_API + '/all-offers'
    )
  }

  delete(destination_id: string): Observable<any> {
    return this.http.delete(
      DESTINATION_API + `/delete/${destination_id}`
    )
  }
}

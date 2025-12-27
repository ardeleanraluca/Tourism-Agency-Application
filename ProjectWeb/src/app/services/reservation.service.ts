import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Reservation} from "../models/Reservation";

const RESERVATION_API = 'https://localhost:5000/reservations';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  constructor(private http: HttpClient) {
  }

  create(reservation: Reservation): Observable<any> {
    return this.http.post(
      RESERVATION_API + '/create',
      reservation
    )
  }

  get_reservation_by_destination(destinationId: string): Observable<any> {
    return this.http.get(
      RESERVATION_API + `/all/${destinationId}`
    )
  }
}

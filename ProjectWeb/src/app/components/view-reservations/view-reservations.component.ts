import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {DatePipe, NgForOf, NgIf} from "@angular/common";
import {MatButton, MatIconButton} from "@angular/material/button";
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from "@angular/material/card";
import {
  MatCalendar, MatCalendarCellClassFunction, MatCalendarCellCssClasses,
  MatDatepickerToggle,
  MatDateRangeInput,
  MatDateRangePicker,
  MatEndDate,
  MatStartDate
} from "@angular/material/datepicker";
import {MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {ActivatedRoute, Router, Routes} from "@angular/router";
import {ReservationService} from "../../services/reservation.service";
import {Reservation} from "../../models/Reservation";
import {provideNativeDateAdapter} from "@angular/material/core";
import {forkJoin, Observable, of} from "rxjs";
import {MatDialog} from "@angular/material/dialog";
import {StatisticsComponent} from "../statistics/statistics.component";

@Component({
  selector: 'app-view-reservations',
  standalone: true,
  imports: [
    DatePipe,
    MatButton,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle,
    MatDateRangeInput,
    MatDateRangePicker,
    MatDatepickerToggle,
    MatEndDate,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatLabel,
    MatStartDate,
    MatSuffix,
    NgForOf,
    NgIf,
    MatCalendar
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './view-reservations.component.html',
  styleUrl: './view-reservations.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class ViewReservationsComponent implements OnInit {
  destination_id: string;
  location: string;
  start_date: Date;
  end_date: Date;
  reservations: Reservation[];
  datesToBeMarked: Date[];

  constructor(private route: Router,
              private activatedRoute: ActivatedRoute,
              private dialogRef: MatDialog,
              private reservationService: ReservationService) {
  }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(params => {
      this.destination_id = params['destinationId'] || '';
      this.location = params['location'] || '';
      this.start_date = params['destination_start_date']
      this.end_date = params['destination_end_date']

      this.reservationService.get_reservation_by_destination(this.destination_id).pipe().subscribe(res => {
          this.reservations = [...res]
          const allDatesToBeMarked: Date[] = [];
          forkJoin(
            this.reservations.map(reservation =>
              this.getAllDatesBetween(new Date(reservation.start_date!), new Date(reservation.end_date!))
            )
          ).subscribe((dateArrays: Date[][]) => {
            // Concatenate all date arrays into one
            const allDatesToBeMarked = dateArrays.reduce((acc, dates) => acc.concat(dates), []);

            // Remove duplicates
            this.datesToBeMarked = Array.from(new Set(allDatesToBeMarked));
          });
        }
      )
    });
  }

  getAllDatesBetween(startDate: Date, endDate: Date): Observable<Date[]> {
    const dates: Date[] = [];
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return of(dates);
  }

  dateClass: MatCalendarCellClassFunction<Date> = (date: Date): MatCalendarCellCssClasses => {
    if (this.datesToBeMarked) {
      const highlightDate = this.datesToBeMarked
        .map((strDate) => new Date(strDate))
        .some(
          (d) =>
            d.getDate() === date.getDate() &&
            d.getMonth() === date.getMonth() &&
            d.getFullYear() === date.getFullYear()
        );
      return highlightDate ? 'marked-date' : 'normal-date';
    }
    return '';
  };

  viewStatistics() {
    const statisticsData = {
      start_date: this.start_date,
      end_date: this.end_date,
      reservations: this.reservations
    }
    const ref = this.dialogRef.open(StatisticsComponent, {
      width: '60%',
      height: '90%',
      data: statisticsData
    });
  }
}

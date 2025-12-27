import {Component, Inject, OnInit, ViewChild} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from "@angular/material/dialog";
import {ChartModule} from 'primeng/chart';
import {Destination} from "../../models/Destination";
import {DestinationService} from "../../services/destination.service";
import {NotificationService} from "../../services/notification.service";
import {Observable, of} from "rxjs";
import {Reservation} from "../../models/Reservation";


@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [
    MatDialogClose,
    ChartModule,

  ],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css'
})
export class StatisticsComponent implements OnInit {
  data: any;
  options: any;

  constructor(private dialogRef: MatDialogRef<StatisticsComponent>,
              @Inject(MAT_DIALOG_DATA) public statisticsData: any) {
  }

  ngOnInit() {
    const months = [...this.getMonthsBetween(this.statisticsData.start_date, this.statisticsData.end_date)]
    this.renderChart(this.mapReservations(months))
  }

  renderChart(data: number[]) {
    this.data = {
      labels: [...this.getMonthsBetween(this.statisticsData.start_date, this.statisticsData.end_date)],
      datasets: [
        {
          label: 'Number of reservations',
          backgroundColor: 'orange',
          borderColor: 'orange',
          barThickness: 50,
          data: data
        }
      ]
    };

    this.options = {
      maintainAspectRatio: false,
      aspectRatio: 0.5,
      plugins: {
        legend: {
          labels: {
            color: 'white'
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: 'white',
            font: {
              weight: 500
            }
          },
          grid: {
            color: 'transparent',
            drawBorder: false
          }
        },
        y: {
          ticks: {
            color: 'white',
            // precision: 0
          },
          grid: {
            color: 'gray',
            drawBorder: true
          }
        }

      }
    };
  }

  mapReservations(months: (string | number)[]): number[] {
    const mappedReservations: number[] = new Array(months.length).fill(0);
    let allMonths: (string | number)[] = []
    this.statisticsData.reservations.forEach((reservation: Reservation) => {
      const months_reservation = this.getMonthsBetween(reservation.start_date!, reservation.end_date!);
      allMonths = allMonths.concat([...months_reservation])
    });

    let i = 0;
    for (let month in months) {
      for (let m in allMonths) {
        if (months[month] === allMonths[m])
          mappedReservations[i] += 1
      }
      i += 1
    }

    return mappedReservations;
  }


  getMonthsBetween(startDate: Date, endDate: Date, longFormat = true): Set<string | number> {
    const months: Set<string | number> = new Set();
    let currentDate = new Date(startDate);
    currentDate.setDate(1);

    const end_date = new Date(endDate)
    while (currentDate <= end_date) {
      if (longFormat) {
        const month = new Date(currentDate).toLocaleString('default', {month: 'long'});
        months.add(month);
      } else {
        const month = new Date(currentDate).getMonth()
        months.add(month);
      }
      currentDate.setMonth(currentDate.getMonth() + 1);
    }
    return months;
  }
}

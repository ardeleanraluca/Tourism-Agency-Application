import {Component, OnInit} from '@angular/core';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from "@angular/material/card";
import {MatTooltipModule} from "@angular/material/tooltip";
import {MatButton, MatIconButton, MatMiniFabButton} from "@angular/material/button";
import {CommonModule} from "@angular/common";
import {MatFormField, MatFormFieldModule} from "@angular/material/form-field";
import {
  MatDatepickerModule,
  MatDatepickerToggle,
  MatDateRangeInput,
  MatDateRangePicker
} from "@angular/material/datepicker";
import {provideNativeDateAdapter} from "@angular/material/core";
import {Destination} from "../../models/Destination";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {MatDialog} from "@angular/material/dialog";
import {DestinationPopupComponent} from "../destination-popup/destination-popup.component";
import {JwtService} from "../../services/jwt.service";
import {UserRole} from "../../helpers/UserRole";
import {MatIcon} from "@angular/material/icon";
import {DestinationService} from "../../services/destination.service";
import {NotificationService} from "../../services/notification.service";
import {ReservationPopupComponent} from "../reservation-popup/reservation-popup.component";

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardImage,
    MatCardContent,
    MatCardSubtitle,
    MatCardTitle,
    MatTooltipModule,
    MatButton,
    MatIconButton,
    CommonModule,
    MatFormField,
    MatDateRangeInput,
    MatDatepickerToggle,
    MatDateRangePicker,
    MatFormFieldModule,
    MatDatepickerModule,
    FormsModule,
    MatIcon,
    MatMiniFabButton,
    ReactiveFormsModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './destinations.component.html',
  styleUrl: './destinations.component.css'
})
export class DestinationsComponent implements OnInit {
  searchValue: string = '';
  pathVariable: string = '';
  filteredDestinations: Destination[] = [];
  destinations: Destination[] = [];
  isAdmin: boolean = false;
  isLogged: boolean = false;
  datePickerForm: FormGroup;
  datePattern: string = '^(0[1-9]|1[0-2])/(0[1-9]|[12][0-9]|3[01])/(19|20)\\d{2}$'

  constructor(private route: ActivatedRoute,
              private router: Router,
              private jwt: JwtService,
              private dialogRef: MatDialog,
              private notification: NotificationService,
              private destinationService: DestinationService) {
  }

  ngOnInit(): void {
    const user = this.jwt.getUserFromCookie()
    if (user != null) {
      this.isLogged = true;
      this.isAdmin = user.role == UserRole.ADMIN;
    } else
      this.isAdmin = false

    this.route.params.subscribe((params) => {
      this.pathVariable = params['pathVariable'] || '';
    });

    if (this.pathVariable != '' && this.pathVariable != 'offers') {
      this.router.navigate(['/destinations'])
      return
    }

    if (this.pathVariable === 'offers') {
      this.destinationService.get_offers().pipe().subscribe(response => {
        this.destinations = [...response]
        this.filteredDestinations = [...response]

      }, error => {
        console.log(error.error.error)
      })
    } else {
      this.destinationService.get_all().pipe().subscribe(response => {
        this.destinations = [...response]
        this.filteredDestinations = [...response]


        this.route.queryParams.subscribe(params => {
          this.searchValue = params['location'] || '';
          this.applyFilter(params['location']?.toLowerCase());
        });

      }, error => {
        console.log(error.error.error)
      })
    }


    this.datePickerForm = new FormGroup({
      start_date: new FormControl(''),
      end_date: new FormControl('')
    });
  }

  applyFilter(filterValue: string) {
    this.filteredDestinations = [...this.destinations]
    if (filterValue)
      this.filteredDestinations = this.filteredDestinations.filter(destination => destination.location?.toLowerCase().includes(filterValue))
  }

  onDestinationPopup() {
    const ref = this.dialogRef.open(DestinationPopupComponent, {
      width: '60%',
      height: '90%'
    });
  }

  onReservationPopup(destination: Destination) {
    const ref = this.dialogRef.open(ReservationPopupComponent, {
      width: '35%',
      height: '75%',
      data: destination
    });
  }


  editDestination(destination: Destination) {
    const ref = this.dialogRef.open(DestinationPopupComponent, {
      width: '60%',
      height: '90%',
      data: destination
    });
  }

  deleteDestination(destination: Destination) {
    this.destinationService.delete(destination.id!).pipe().subscribe(response => {
      this.notification.showPopupMessage("Destination was deleted successfully", "OK");
      setTimeout(() => {
        this.notification.closePopupMessage();
        location.reload()
      }, 1500);
    }, error => {
      this.notification.showPopupMessage(error.error.error, "OK");
    })
  }

  protected readonly Date = Date;

  viewReservation(destination: Destination) {
    this.router.navigate(['/reservations'], {
      queryParams: {
        location: destination.location,
        destination_start_date: destination.start_date,
        destination_end_date: destination.end_date,
        destinationId: destination.id
      }
    });
  }

  onDateChange(event: any) {
    this.filteredDestinations = [...this.destinations]
    const startDate = this.datePickerForm.get('start_date')!;
    const endDate = this.datePickerForm.get('end_date')!;

    if (startDate.value !== '' && startDate.value !== null && endDate.value !== '' && endDate.value !== null) {
      this.filteredDestinations = this.filteredDestinations.filter(destination => new Date(destination.start_date!).setHours(0, 0, 0, 0) <= startDate.value &&
        new Date(destination.end_date!).setHours(0, 0, 0, 0) >= endDate.value)
      return;
    }

    if (startDate.value !== '' && startDate.value !== null) {
      this.filteredDestinations = this.filteredDestinations.filter(destination => new Date(destination.start_date!).setHours(0, 0, 0, 0) >= startDate.value ||
        new Date(destination.end_date!).setHours(0, 0, 0, 0) >= startDate.value)
      return;
    }

    if (endDate.value !== '' && endDate.value !== null) {
      this.filteredDestinations = this.filteredDestinations.filter(destination => new Date(destination.end_date!).setHours(0, 0, 0, 0) <= endDate.value ||
        new Date(destination.start_date!).setHours(0, 0, 0, 0) >= endDate.value)
      return;
    }

    return this.filteredDestinations

  }
}

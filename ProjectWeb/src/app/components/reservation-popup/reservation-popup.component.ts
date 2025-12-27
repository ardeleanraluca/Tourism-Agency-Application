import {Component, Inject, OnInit} from '@angular/core';
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {
  MatDatepicker, MatDatepickerInput,
  MatDatepickerToggle,
  MatDateRangeInput,
  MatDateRangePicker,
  MatEndDate,
  MatStartDate
} from "@angular/material/datepicker";
import {MatError, MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {NgIf} from "@angular/common";
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from "@angular/material/dialog";
import {Destination} from "../../models/Destination";
import {DestinationService} from "../../services/destination.service";
import {NotificationService} from "../../services/notification.service";
import {MatTooltip} from "@angular/material/tooltip";
import {provideNativeDateAdapter} from "@angular/material/core";
import {Reservation} from "../../models/Reservation";
import {ReservationService} from "../../services/reservation.service";
import {JwtService} from "../../services/jwt.service";
import {User} from "../../models/User";

@Component({
  selector: 'app-reservation-popup',
  standalone: true,
  imports: [
    CdkTextareaAutosize,
    FormsModule,
    MatButton,
    MatDateRangeInput,
    MatDateRangePicker,
    MatDatepickerToggle,
    MatEndDate,
    MatError,
    MatFormField,
    MatIcon,
    MatInput,
    MatLabel,
    MatStartDate,
    MatSuffix,
    NgIf,
    MatDialogClose,
    ReactiveFormsModule,
    MatTooltip,
    MatDatepicker,
    MatDatepickerInput
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './reservation-popup.component.html',
  styleUrl: './reservation-popup.component.css'
})
export class ReservationPopupComponent implements OnInit {
  reservationForm: FormGroup;
  minDate: Date;
  maxDate: Date;
  user: User

  constructor(private dialogRef: MatDialogRef<ReservationPopupComponent>,
              @Inject(MAT_DIALOG_DATA) public destinationData: Destination,
              private jwt: JwtService,
              private reservationService: ReservationService,
              private notification: NotificationService) {
  }

  ngOnInit() {
    this.user = this.jwt.getUserFromCookie()!

    if (this.destinationData) {
      this.minDate = new Date(this.destinationData.start_date!)
      this.maxDate = new Date(this.destinationData.end_date!)

      this.reservationForm = new FormGroup({
        start_date: new FormControl('', Validators.required),
        end_date: new FormControl('', Validators.required),
        reserved_spots: new FormControl('', Validators.required),
        total_price: new FormControl({value: '', disabled: true}),
      });
    }
  }

  getErrorMessage(val: string): string | void {
    if (this.reservationForm.get(val)?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  onSpotsChange() {
    const spots = this.reservationForm.get('reserved_spots')
    if (spots?.value && (spots.value < 1 || spots.value > this.destinationData.available_spots!))
      spots.setErrors({'spotsOutOfRange': true});

    this.calculate_total_price()
  }

  onStartDateChange() {
    const startDate = this.reservationForm.get('start_date')!;

    if (!startDate.invalid)
      startDate.value.setHours(0, 0, 0, 0);
    this.minDate.setHours(0, 0, 0, 0);
    this.maxDate.setHours(0, 0, 0, 0);

    if (startDate.value && (startDate.value < this.minDate || startDate.value > this.maxDate))
      startDate.setErrors({'dateOutOfRange': true});

    this.calculate_total_price()
  }

  onEndDateChange() {
    const endDate = this.reservationForm.get('end_date')!;

    if (!endDate.invalid)
      endDate.value.setHours(0, 0, 0, 0);
    this.minDate.setHours(0, 0, 0, 0);
    this.maxDate.setHours(0, 0, 0, 0);

    if (endDate.value && (endDate.value < this.minDate || endDate.value > this.maxDate))
      endDate.setErrors({'dateOutOfRange': true});

    this.calculate_total_price()
  }

  calculate_total_price() {
    const spots = this.reservationForm.get('reserved_spots')!;
    const startDate = this.reservationForm.get('start_date')!;
    const endDate = this.reservationForm.get('end_date')!;
    const totalPrice = this.reservationForm.get('total_price')!;

    console.log(endDate.hasError('required'))

    if (spots.invalid || startDate.invalid || endDate.invalid) {
      totalPrice.setValue('')
      return
    }


    startDate.value.setHours(0, 0, 0, 0);
    endDate.value.setHours(0, 0, 0, 0);

    const differenceInTime = endDate.value.getTime() - startDate.value.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
    const numberOfNights = Math.round(differenceInDays);

    const price_with_discount = this.destinationData.price_per_night! - this.destinationData.price_per_night! * this.destinationData.discount!

    totalPrice.setValue(price_with_discount * numberOfNights * spots.value)
  }

  onSubmit(destination_id: string) {
    const newReservationData = this.reservationForm.value;
    const totalPrice = this.reservationForm.get('total_price')!;

    const reservation: Reservation = {
      reservation_date: new Date(),
      start_date: newReservationData.start_date,
      end_date: newReservationData.end_date,
      reserved_spots: newReservationData.reserved_spots,
      total_price: totalPrice.value,
      destination_id: destination_id,
      user_id: this.user.id
    };

    console.log(reservation)

    this.reservationService.create(reservation).pipe().subscribe(response => {
      this.notification.showPopupMessage("The reservation was created successfully", "OK");
      this.dialogRef.close();
      setTimeout(() => {
        this.notification.closePopupMessage();
        location.reload()
      }, 1500);
    }, error => {
      this.notification.showPopupMessage(error.error.error, "OK");
    })
  }


}

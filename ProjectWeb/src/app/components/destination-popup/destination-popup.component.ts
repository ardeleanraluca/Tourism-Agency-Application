import {Component, Inject, OnInit} from '@angular/core';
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
  MatDatepickerToggle,
  MatDateRangeInput,
  MatDateRangePicker,
  MatEndDate,
  MatStartDate
} from "@angular/material/datepicker";
import {MatError, MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {NgForOf, NgIf} from "@angular/common";
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from "@angular/material/dialog";
import {MatInput} from "@angular/material/input";
import {MatIcon} from "@angular/material/icon";
import {provideNativeDateAdapter} from "@angular/material/core";
import {MatTooltip} from "@angular/material/tooltip";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {Destination} from "../../models/Destination";
import {DestinationService} from "../../services/destination.service";
import {NotificationService} from "../../services/notification.service";

@Component({
  selector: 'app-destination-popup',
  standalone: true,
  imports: [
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
    MatLabel,
    MatStartDate,
    MatSuffix,
    NgForOf,
    NgIf,
    MatInput,
    MatIcon,
    MatTooltip,
    CdkTextareaAutosize,
    ReactiveFormsModule,
    MatError,
    FormsModule,
    MatIconButton,
    MatDialogClose
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './destination-popup.component.html',
  styleUrl: './destination-popup.component.css'
})
export class DestinationPopupComponent implements OnInit {
  selectedFileName: string = 'No file chosen'
  destinationForm: FormGroup;
  discount: 0;
  selectedFile: File;
  imageURL: string;

  constructor(private dialogRef: MatDialogRef<DestinationPopupComponent>,
              @Inject(MAT_DIALOG_DATA) public destinationData: Destination,
              private destinationService: DestinationService,
              private notification: NotificationService) {
  }

  ngOnInit() {
    if (this.destinationData) {
      console.log(this.destinationData)
      this.destinationForm = new FormGroup({
        location: new FormControl(this.destinationData.location, Validators.required),
        price_per_night: new FormControl(this.destinationData.price_per_night, Validators.required),
        discount: new FormControl(this.destinationData.discount! * 100),
        available_spots: new FormControl(this.destinationData.available_spots, Validators.required),
        start_date: new FormControl(new Date(this.destinationData.start_date!), Validators.required),
        end_date: new FormControl(new Date(this.destinationData.end_date!), Validators.required),
        description: new FormControl(this.destinationData.description, Validators.required),
        image: new FormControl({value: this.destinationData.imageName, disabled: true}, Validators.required),
      });
      this.selectedFileName = this.destinationData.imageName!
      this.imageURL = 'data:image/jpeg;base64,' + this.destinationData.image
      var previewImage = document.getElementById('previewImage');
      previewImage!.style.backgroundImage = "url('" + this.imageURL + "')";

      const byteCharacters = atob(this.destinationData.image);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {type: 'image/png'}); // Adjust the MIME type according to your image type

      this.selectedFile = new File([blob], this.destinationData.imageName!, {type: 'image/png'})
    } else {
      this.destinationForm = new FormGroup({
        location: new FormControl('', Validators.required),
        price_per_night: new FormControl('', Validators.required),
        discount: new FormControl('0'),
        available_spots: new FormControl('', Validators.required),
        start_date: new FormControl('', Validators.required),
        end_date: new FormControl('', Validators.required),
        description: new FormControl('', Validators.required),
        image: new FormControl({value: null, disabled: true}, Validators.required),
      });
      this.destinationForm?.get('image')?.setErrors({required: true});


      var previewImage = document.getElementById('previewImage');
      previewImage!.style.backgroundImage = "url('" + "/assets/images/no_image-removebg.png" + "')";

    }
  }


  getErrorMessage(val: string): string | void {
    if (this.destinationForm.get(val)?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  setDefaultIfEmpty(event: any) {
    const value = event.target.value;
    if (value === '') {
      this.destinationForm.get('discount')?.patchValue(0);
    }
    if ((value as number) > 100) {
      this.destinationForm.get('discount')?.patchValue(100);
    }
    if ((value as number) < 0) {
      this.destinationForm.get('discount')?.patchValue(0);
    }
  }

  setDefaultForSpots(event: any) {
    const value = event.target.value;
    if ((value as number) < 1) {
      this.destinationForm.get('available_spots')?.patchValue(1);
    }
  }

  setDefaultForPrice(event: any) {
    const value = event.target.value;
    if ((value as number) < 1) {
      this.destinationForm.get('price_per_night')?.patchValue(1);
    }
  }

  onFileSelected(event: any) {
    if (event.target.files) {
      const file = event.target.files[0];
      this.selectedFileName = file.name;
      this.selectedFile = file;

      // File Preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imageURL = reader.result as string;
        var previewImage = document.getElementById('previewImage');
        previewImage!.style.backgroundImage = "url('" + this.imageURL + "')";
      }
      reader.readAsDataURL(file)
    }

    console.log(this.imageURL)
  }

  onSubmit() {
    const newDestinationData = this.destinationForm.value;

    const destination: Destination = {
      location: newDestinationData.location,
      price_per_night: newDestinationData.price_per_night,
      discount: newDestinationData.discount,
      available_spots: newDestinationData.available_spots,
      start_date: newDestinationData.start_date,
      end_date: newDestinationData.end_date,
      description: newDestinationData.description,
    };

    if (this.destinationData) {
      if (!this.selectedFile) {
        this.notification.showPopupMessage("Please select an image", "OK");
        return;
      }

      this.destinationService.update(this.destinationData.id!, destination, this.selectedFile).pipe().subscribe(response => {
        this.notification.showPopupMessage("The destination was updated successfully", "OK");
        this.dialogRef.close();
        setTimeout(() => {
          this.notification.closePopupMessage();
          location.reload()
        }, 1500);
      }, error => {
        this.notification.showPopupMessage(error.error.error, "OK");
      })
    } else {
      if (!this.selectedFile) {
        this.notification.showPopupMessage("Please select an image", "OK");
        return;
      }

      this.destinationService.create(destination, this.selectedFile).pipe().subscribe(response => {
        this.notification.showPopupMessage("New destination was added successfully", "OK");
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
}

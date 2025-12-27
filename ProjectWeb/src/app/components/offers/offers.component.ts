import {Component, OnInit} from '@angular/core';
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
import {MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {NgForOf, NgIf} from "@angular/common";
import {provideNativeDateAdapter} from "@angular/material/core";
import {Destination} from "../../models/Destination";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatIcon} from "@angular/material/icon";
import {ActivatedRoute, Router} from "@angular/router";
import {JwtService} from "../../services/jwt.service";
import {MatDialog} from "@angular/material/dialog";
import {UserRole} from "../../helpers/UserRole";

@Component({
  selector: 'app-offers',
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
    ReactiveFormsModule,
    FormsModule,
    MatIcon,
    MatIconButton
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.css'
})
export class OffersComponent implements OnInit {
  searchValue: string = '';
  isAdmin: boolean = false;

  constructor(private route: ActivatedRoute,
              private router: Router,
              private jwt: JwtService,
              private dialogRef: MatDialog,) {
  }

  ngOnInit(): void {
    const user = this.jwt.getUserFromCookie()
    if (user != null)
      this.isAdmin = user.role == UserRole.ADMIN;
    else
      this.isAdmin = false
  }

  destinations: Destination[] = [
    // {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // },
    // {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // },
    // {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // }, {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // }, {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // }, {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // }, {
    //   image: '/assets/images/best-dream-vacations-15',
    //   description: 'Description',
    //   location: 'Rio de Janeiro, Brazil',
    //   period: '8/15/2024 - /8/22/2024',
    //   price_per_night: 300,
    //   available_spots: 10,
    //   discount: 0.1
    // },
  ]
  filteredDestinations = [...this.destinations]


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    if (!filterValue)
      this.filteredDestinations = this.destinations
    this.filteredDestinations = this.filteredDestinations.filter(destination => destination.location?.toLowerCase().includes(filterValue))
  }
}

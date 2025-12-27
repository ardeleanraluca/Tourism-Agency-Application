import {Component} from '@angular/core';
import {DestinationsComponent} from "../destinations/destinations.component";
import {MatButton} from "@angular/material/button";
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [DestinationsComponent, MatButton, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private router: Router) {
  }

  navigateToDestinations() {
    this.router.navigate(['/destinations']);
  }
}

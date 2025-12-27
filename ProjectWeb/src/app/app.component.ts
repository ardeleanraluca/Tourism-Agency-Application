import {FormsModule} from '@angular/forms';
import {Component, OnInit} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {MenuComponent} from "./components/menu/menu.component";
import {DestinationsComponent} from "./components/destinations/destinations.component";
import {HomeComponent} from "./components/home/home.component";
import {ContactComponent} from "./components/contact/contact.component";
import {HttpClientModule} from "@angular/common/http";
import {CookieService} from "ngx-cookie-service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterOutlet, MenuComponent, DestinationsComponent, HomeComponent, ContactComponent, RouterLink, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'ZenJourney';

  constructor(private cookieService: CookieService) {
  }

  ngOnInit() {
    this.getLocation()
  }

  getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position: any) => {
          if (position) {
            const location = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            }
            // console.log(location.latitude)
            // console.log(location.longitude)
            this.cookieService.set("location", location.latitude + ", " + location.longitude)

          }
        },
        (error: any) => this.cookieService.delete("location"));
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }

}

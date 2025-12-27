import {Routes} from '@angular/router';
import {HomeComponent} from "./components/home/home.component";
import {DestinationsComponent} from "./components/destinations/destinations.component";
import {ContactComponent} from "./components/contact/contact.component";
import {OffersComponent} from "./components/offers/offers.component";
import {LoginPageComponent} from "./components/login-page/login-page.component";
import {SignupPageComponent} from "./components/signup-page/signup-page.component";
import {DestinationPopupComponent} from "./components/destination-popup/destination-popup.component";
import {ViewReservationsComponent} from "./components/view-reservations/view-reservations.component";
import {IsLogged} from "./guards/is-logged";
import {IsLoggedAdmin} from "./guards/is-logged-admin";

export const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'destinations/:pathVariable', component: DestinationsComponent},
  {path: 'destinations', component: DestinationsComponent},
  {path: 'reservations', component: ViewReservationsComponent, canActivate: [IsLoggedAdmin]},
  {path: 'offers', component: OffersComponent},
  {path: 'contact', component: ContactComponent},
  {path: 'login', component: LoginPageComponent},
  {path: 'signup', component: SignupPageComponent},
  {path: '**', redirectTo: 'home', pathMatch: 'full'},
];

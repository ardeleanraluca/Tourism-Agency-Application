import {AfterContentInit, Component, OnInit} from '@angular/core';
import {Router, RouterLink} from "@angular/router";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {DestinationPopupComponent} from "../destination-popup/destination-popup.component";
import {JwtService} from "../../services/jwt.service";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, FormsModule, NgIf],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  searchValue: string = '';
  isLogged = false;

  constructor(private router: Router,
              private jwt: JwtService) {
  }

  ngOnInit(): void {
    this.updateNavbar();

    this.jwt.cookieChangeEvent.subscribe(() => {
      this.updateNavbar();
    });
  }

  updateNavbar(): void {
    const user = this.jwt.getUserFromCookie()
    if (user != null)
      this.isLogged = true;
    else
      this.isLogged = false;
  }

  onLogOut() {
    this.jwt.deleteCookie();
  }


  onEnterKeyPressed(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    if (filterValue == '')
      this.router.navigate(['/destinations']);
    else
      this.router.navigate(['/destinations'], {queryParams: {location: filterValue}});
  }

  goToOffers() {
    this.router.navigate(['/destinations', 'offers']);
  }
}

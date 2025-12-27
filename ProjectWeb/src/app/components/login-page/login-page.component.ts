import {Component, OnInit} from '@angular/core';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatError, MatFormField, MatLabel, MatPrefix, MatSuffix} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {Router, RouterLink} from "@angular/router";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {UserService} from "../../services/user.service";
import {NotificationService} from "../../services/notification.service";
import {User} from "../../models/User";
import {MatIcon} from "@angular/material/icon";
import {NgIf} from "@angular/common";
import {CookieService} from "ngx-cookie-service";
import {JwtService} from "../../services/jwt.service";

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    RouterLink,
    ReactiveFormsModule,
    MatPrefix,
    MatIconButton,
    MatIcon,
    MatSuffix,
    MatError,
    NgIf
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent implements OnInit {
  logInForm: FormGroup;
  hidePassword = true;

  constructor(private userService: UserService,
              private router: Router,
              private jwt: JwtService,
              private cookieService: CookieService,
              private notification: NotificationService) {
  }

  ngOnInit() {
    this.logInForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  getErrorMessageEmail(): string | void {
    if (this.logInForm.get('email')?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  getErrorMessagePassword(): string | void {
    if (this.logInForm.get('password')?.hasError('required')) {
      return 'You must enter a value';
    }
  }


  onSubmit(): void {
    const logInData = this.logInForm.value;
    const user: User = {
      email: logInData.email,
      password: logInData.password
    }

    this.userService.login(user).pipe().subscribe(response => {
      this.jwt.dispatchCookieChangeEvent();
      this.jwt.startExpirationPolling("app-auth", response.expires)
      this.router.navigate(['/destinations']);
    }, error => {
      this.notification.showPopupMessage(error.error.error, "OK");
    })

  }
}

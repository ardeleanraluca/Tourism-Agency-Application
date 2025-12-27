import {ApplicationConfig, importProvidersFrom} from '@angular/core';
import {provideRouter, RouterModule} from '@angular/router';

import {routes} from './app.routes';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {HttpClientModule} from "@angular/common/http";
import {NotificationService} from "./services/notification.service";
import {CookieService} from "ngx-cookie-service";
import {JwtService} from "./services/jwt.service";
import {DestinationService} from "./services/destination.service";
import {IsLoggedAdmin} from "./guards/is-logged-admin";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    provideAnimationsAsync(),
    importProvidersFrom(HttpClientModule),
    NotificationService,
    CookieService,
    JwtService,
    DestinationService,
  ],
};

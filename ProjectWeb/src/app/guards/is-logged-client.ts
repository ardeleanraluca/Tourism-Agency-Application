import {Injectable} from '@angular/core';
import {CanActivate, Router} from '@angular/router';
import {UserRole} from "../helpers/UserRole";
import {User} from "../models/User";
import {JwtService} from "../services/jwt.service";

@Injectable({
  providedIn: 'root'
})
export class IsLoggedAdmin implements CanActivate {

  constructor(private router: Router,
              private jwtService: JwtService) {
  }

  canActivate(): boolean {
    const user: User | null = this.jwtService.getUserFromCookie()
    if (user && user.role != UserRole.CLIENT) {
      this.router.navigate(['/login']);
      return false
    }

    return true;
  }

}

import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Injectable({ providedIn: 'root' })
export class ProgramFormGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  async canActivate(): Promise<boolean | UrlTree> {
    const loggedIn = await this.auth.isLoggedIn();
    return loggedIn ? true : this.router.parseUrl('/usuario/ingresar?destino=/programas/datos');
  }
}

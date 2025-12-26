import { Component } from '@angular/core';
import { Router } from '@angular/router';
import keycloak from '../../core/services/keycloak.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(
      private router: Router
    ) {}

    goToCart(): void {
  this.router.navigate(['/cart']);
    }
  logout(): void {
    keycloak.logout({
      redirectUri: window.location.origin
    });
  }
}

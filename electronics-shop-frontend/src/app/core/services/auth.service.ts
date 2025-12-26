import keycloak from './keycloak.service';

export class AuthService {

  getToken(): string {
    return keycloak.token!;
  }

  logout() {
    keycloak.logout();
  }

  getUserInfo() {
    return keycloak.tokenParsed;
  }
}

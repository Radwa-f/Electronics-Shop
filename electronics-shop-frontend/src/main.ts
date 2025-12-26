import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import keycloak from './app/core/services/keycloak.service';
import { authInterceptor } from './app/core/interceptors/auth.interceptor';

keycloak.init({
  onLoad: 'login-required',
  checkLoginIframe: false
}).then(() => {
  bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(routes), // 🔴 THIS WAS MISSING
      provideHttpClient(
        withInterceptors([authInterceptor])
      )
    ]
  });
});

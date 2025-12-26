import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'spring-boot-microservices-realm',
  clientId: 'frontend-angular'
});

export default keycloak;

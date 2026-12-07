import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Backend Labs API')
    .setDescription('API с авторизацией через Keycloak OAuth 2.0')
    .setVersion('1.0')
    .addOAuth2({
      type: 'oauth2',
      flows: {
        authorizationCode: {
          authorizationUrl: 'http://localhost:8080/realms/Vlad/protocol/openid-connect/auth',
          tokenUrl: 'http://localhost:8080/realms/Vlad/protocol/openid-connect/token',
          scopes: { openid: 'OpenID', profile: 'Profile', email: 'Email' },
        },
        password: {
          tokenUrl: 'http://localhost:8080/realms/Vlad/protocol/openid-connect/token',
          scopes: { openid: 'OpenID' },
        },
        clientCredentials: {
          tokenUrl: 'http://localhost:8080/realms/Vlad/protocol/openid-connect/token',
          scopes: { openid: 'OpenID' },
        },
        implicit: {
          authorizationUrl: 'http://localhost:8080/realms/Vlad/protocol/openid-connect/auth',
          scopes: { openid: 'OpenID' },
        },
      },
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}
bootstrap();
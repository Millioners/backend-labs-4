# OAuth 2.0 Testing — Keycloak

Realm: Vlad
Keycloak: http://localhost:8080

## 1. Client Credentials Flow
POST /realms/Vlad/protocol/openid-connect/token
Body: grant_type=client_credentials, client_id=nest-app
Ответ: 200 OK, access_token, token_type=Bearer

## 2. Password Flow — user1
Body: grant_type=password, username=user1, password=123456
Ответ: 200 OK, access_token с ролями app-user

## 3. Authorization Code Flow
Postman -> Authorization -> OAuth 2.0 -> Get New Access Token -> Login user1
Ответ: 200 OK, есть access_token + refresh_token + id_token

## 4. Implicit Flow
Postman -> Grant Type: Implicit
Результат: в Keycloak 26 отключён, ошибка Implicit flow is disabled
Вывод: небезопасный, заменён на Authorization Code + PKCE

## 5. OpenAPI Client (Swagger UI)
http://localhost:3000/api
- GET /test/public — 200 без токена
- GET /test/protected без токена — 401
- GET /test/protected с токеном user1 — 200
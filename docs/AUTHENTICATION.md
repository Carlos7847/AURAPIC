# Autenticación AuraPic - Documentación

## Configuración del Backend

El frontend se conecta al backend de AuraPic (API_AURAPIC) para la autenticación.

### Variables de entorno

1. Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

2. Configura la URL del backend:

```env
NUXT_PUBLIC_API_BASE=http://localhost:3001
```

### Endpoints del Backend (Esperados)

El composable `useAuth` espera los siguientes endpoints en el backend:

#### 1. Registro

```http
POST /auth/register
Content-Type: application/json

{
  "fullName": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123"
}
```

**Respuesta esperada (201 Created):**

```json
{
  "user": {
    "id": "uuid",
    "email": "juan@example.com",
    "fullName": "Juan Pérez",
    "credits": 10,
    "role": "USER"
  },
  "tokens": {
    "accessToken": "eyJhbG...",
    "refreshToken": "eyJhbG..."
  }
}
```

#### 2. Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Respuesta esperada (200 OK):**

```json
{
  "user": {
    "id": "uuid",
    "email": "juan@example.com",
    "fullName": "Juan Pérez",
    "credits": 10,
    "role": "USER"
  },
  "tokens": {
    "accessToken": "eyJhbG...",
    "refreshToken": "eyJhbG..."
  }
}
```

#### 3. Perfil de usuario

```http
GET /auth/profile
Authorization: Bearer {accessToken}
```

**Respuesta esperada (200 OK):**

```json
{
  "id": "uuid",
  "email": "juan@example.com",
  "fullName": "Juan Pérez",
  "credits": 10,
  "role": "USER"
}
```

#### 4. Refresh Token

```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbG..."
}
```

**Respuesta esperada (200 OK):**

```json
{
  "accessToken": "eyJhbG..."
}
```

#### 5. Logout (Opcional)

```http
POST /auth/logout
Authorization: Bearer {accessToken}
```

**Respuesta esperada (200 OK):**

```json
{
  "message": "Logged out successfully"
}
```

## Flujo de Autenticación

### 1. Registro/Login

- Usuario completa el formulario
- Se llama a `register()` o `login()` del composable `useAuth`
- Los tokens se guardan en `localStorage` y en el estado de Nuxt
- Redirección automática a `/app`

### 2. Persistencia de sesión

- Al cargar la app, el plugin `auth.client.ts` ejecuta `initAuth()`
- Se leen los tokens de `localStorage`
- Se llama a `/auth/me` para obtener el perfil del usuario
- Si la llamada falla, se eliminan los tokens y se redirige al login

### 3. Refresh automático

- Cuando una petición devuelve 401
- Se intenta refrescar el token con `/auth/refresh`
- Si funciona, se reintenta la petición original
- Si falla, se cierra sesión y redirige al login

### 4. Logout

- Se llama a `logout()` del composable
- Se eliminan tokens de localStorage y estado
- Redirección a la home (`/`)

## Uso en componentes

```vue
<script setup>
const { user, isAuthenticated, login, logout, loading } = useAuth();

// Acceder a datos del usuario
console.log(user.value?.email);
console.log(user.value?.credits);

// Hacer login
async function handleLogin() {
  try {
    await login({
      email: "test@example.com",
      password: "password123",
    });
  } catch (error) {
    console.error(error.message);
  }
}
</script>

<template>
  <div v-if="isAuthenticated">
    <p>Bienvenido {{ user?.fullName }}</p>
    <p>Créditos: {{ user?.credits }}</p>
    <button @click="logout">Cerrar sesión</button>
  </div>
</template>
```

## API Calls Autenticadas

Para hacer llamadas al backend desde otros composables/componentes:

```typescript
const { apiCall } = useAuth();

// GET request
const data = await apiCall<MyDataType>("/api/some-endpoint");

// POST request
const result = await apiCall<ResultType>("/api/create", {
  method: "POST",
  body: JSON.stringify({ name: "test" }),
});
```

El método `apiCall` automáticamente:

- Agrega el header `Authorization: Bearer {token}`
- Maneja errores 401 e intenta refresh
- Devuelve JSON parseado

## Seguridad

- Los tokens se almacenan en `localStorage` (OK para SSR/Client apps)
- Para máxima seguridad, considera usar cookies HttpOnly
- Los refresh tokens tienen mayor duración que access tokens
- El backend debe validar tokens JWT en cada request

## Próximos pasos

1. ✅ Crear middleware `auth` para proteger rutas
2. ✅ Implementar OAuth con Google
3. ✅ Agregar manejo de errores más específico
4. ✅ Implementar "Remember me" con refresh tokens más largos

# API Integration Guide

Complete guide for integrating the PRC Joyful Track Mobile app with the backend API.

## 🔗 Base Configuration

### Environment Variables

Create `.env.local` file:

```env
# API Configuration
EXPO_PUBLIC_API_BASE_URL=https://api.example.com/api/v1
EXPO_PUBLIC_API_VERSION=v1
EXPO_PUBLIC_ENVIRONMENT=development

# Feature Flags
EXPO_PUBLIC_ENABLE_OFFLINE_MODE=false
EXPO_PUBLIC_ENABLE_DEBUG_MENU=true
```

### API Service Setup

Create `src/services/api.ts`:

```typescript
import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

class APIService {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000/api/v1';

    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use(async (config) => {
      const token = await AsyncStorage.getItem('@auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle responses
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired - logout user
          await AsyncStorage.removeItem('@auth_token');
          // Trigger logout action
        }
        return Promise.reject(error);
      }
    );
  }

  getClient(): AxiosInstance {
    return this.client;
  }
}

export const apiService = new APIService();
```

---

## 🔐 Authentication Endpoints

### 1. Login

**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "cpf": "11144477735",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials",
  "status": 401,
  "code": "INVALID_CREDENTIALS"
}
```

**Error (404):**
```json
{
  "message": "User not found",
  "status": 404,
  "code": "USER_NOT_FOUND"
}
```

### 2. Register

**Endpoint:** `POST /auth/register`

**Request:**
```json
{
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400
}
```

**Error (400):**
```json
{
  "message": "CPF already registered",
  "status": 400,
  "code": "CPF_ALREADY_EXISTS"
}
```

### 3. Forgot Password

**Endpoint:** `POST /auth/forgot-password`

**Request:**
```json
{
  "email": "joao@example.com"
}
```

**Response (200):**
```json
{
  "message": "Reset link sent to email"
}
```

### 4. Refresh Token

**Endpoint:** `POST /auth/refresh`

**Request:**
```json
{
  "token": "old-token-here"
}
```

**Response (200):**
```json
{
  "token": "new-token-here",
  "expiresIn": 86400
}
```

---

## 👤 User Endpoints

### 1. Get Profile

**Endpoint:** `GET /users/profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "curso": "Engenharia",
  "validade": "2025-12-31",
  "desconto": 16.90,
  "codigoBarras": "2024.0312.0087"
}
```

### 2. Update Profile

**Endpoint:** `PUT /users/profile`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request:**
```json
{
  "name": "João Silva",
  "email": "novo@example.com"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "name": "João Silva",
  "email": "novo@example.com",
  "message": "Profile updated successfully"
}
```

### 3. Change Password

**Endpoint:** `POST /users/change-password`

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "oldPassword": "old123",
  "newPassword": "new456"
}
```

**Response (200):**
```json
{
  "message": "Password changed successfully"
}
```

---

## 🍽️ Consumption History Endpoints

### 1. List History

**Endpoint:** `GET /consumos/history`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?page=1&limit=20&status=all
```

**Response (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "studentId": "uuid",
      "studentName": "João Silva",
      "entrada": "2026-04-14T11:30:00Z",
      "saida": "2026-04-14T12:15:00Z",
      "predio": "Central",
      "curso": "Engenharia",
      "status": "fechado",
      "createdAt": "2026-04-14T11:30:00Z"
    }
  ],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 20,
    "pages": 3
  }
}
```

### 2. Get Single Record

**Endpoint:** `GET /consumos/history/{id}`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid",
  "studentId": "uuid",
  "entrada": "2026-04-14T11:30:00Z",
  "saida": "2026-04-14T12:15:00Z",
  "predio": "Central",
  "curso": "Engenharia",
  "status": "fechado",
  "createdAt": "2026-04-14T11:30:00Z"
}
```

### 3. Register Entry

**Endpoint:** `POST /consumos/entrada`

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "codigoBarras": "2024.0312.0087"
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "studentId": "uuid",
  "entrada": "2026-04-14T11:30:00Z",
  "status": "aberto",
  "message": "Entry registered successfully"
}
```

### 4. Register Exit

**Endpoint:** `POST /consumos/saida`

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "codigoBarras": "2024.0312.0087"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "saida": "2026-04-14T12:15:00Z",
  "status": "fechado",
  "duration": 45,
  "message": "Exit registered successfully"
}
```

---

## 📊 Error Handling

### Standard Error Response Format

```json
{
  "message": "Human-readable error message",
  "status": 400,
  "code": "ERROR_CODE",
  "details": {
    "field": "Additional context"
  }
}
```

### Common HTTP Status Codes

| Status | Meaning | Action |
|--------|---------|--------|
| **200** | OK | Success |
| **201** | Created | Resource created |
| **400** | Bad Request | Fix input data |
| **401** | Unauthorized | Refresh/re-login |
| **403** | Forbidden | Access denied |
| **404** | Not Found | Resource doesn't exist |
| **409** | Conflict | Resource conflict |
| **429** | Too Many Requests | Rate limited |
| **500** | Server Error | Backend issue |
| **503** | Service Unavailable | Server down |

### Example Error Handling

```typescript
try {
  const response = await apiService.getClient().post('/auth/login', {
    cpf,
    password,
  });
  return response.data;
} catch (error) {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const code = error.response?.data?.code;

    switch (status) {
      case 401:
        // Unauthorized - show login error
        throw new Error('Invalid CPF or password');
      case 404:
        // Not found - user doesn't exist
        throw new Error('User not found');
      case 429:
        // Rate limited
        throw new Error('Too many attempts, try again later');
      case 500:
        // Server error
        throw new Error('Server error, try again later');
      default:
        throw new Error(error.response?.data?.message || 'An error occurred');
    }
  }
  throw error;
}
```

---

## 🔄 Rate Limiting

The API implements rate limiting:

```
Rate Limit: 1000 requests per hour per user
Burst Limit: 100 requests per minute
```

**Response Headers:**
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1620000000
```

**When Limited (429):**
```json
{
  "message": "Rate limit exceeded",
  "status": 429,
  "code": "RATE_LIMITED",
  "retryAfter": 60
}
```

---

## 🔒 Security

### Authentication Flow

1. User logs in with CPF + password
2. Server returns JWT token
3. Client stores token in AsyncStorage
4. Include `Authorization: Bearer {token}` header in all requests
5. Token expires after `expiresIn` seconds
6. Refresh token to get new token before expiry

### HTTPS Only

All API requests must use HTTPS:

```typescript
// ✅ Correct
EXPO_PUBLIC_API_BASE_URL=https://api.example.com

// ❌ Wrong (HTTP only allowed in development)
EXPO_PUBLIC_API_BASE_URL=http://api.example.com
```

### Token Storage

Tokens are stored in AsyncStorage with platform-specific encryption. For production:

```typescript
// Consider implementing Keychain (iOS) / Keystore (Android)
import * as SecureStore from 'expo-secure-store';

// Store securely
await SecureStore.setItemAsync('auth_token', token);

// Retrieve securely
const token = await SecureStore.getItemAsync('auth_token');
```

---

## 📝 Implementation Checklist

- [ ] Configure `.env.local` with API endpoints
- [ ] Create `src/services/api.ts` with axios setup
- [ ] Implement token interceptors
- [ ] Add error handling
- [ ] Test all auth endpoints
- [ ] Test consumption history endpoints
- [ ] Implement refresh token logic
- [ ] Add offline mode (optional)
- [ ] Setup error logging
- [ ] Configure analytics

---

## 🧪 Testing API Locally

### Using cURL

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"cpf":"11144477735","password":"password"}'

# Get profile (replace TOKEN)
curl -X GET http://localhost:3000/api/v1/users/profile \
  -H "Authorization: Bearer TOKEN"

# List history
curl -X GET http://localhost:3000/api/v1/consumos/history \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import Postman collection from backend repo
2. Set environment variable for API URL
3. Run requests with token authentication
4. Save examples for reference

---

## 🔗 Related Documentation

- [Backend API Docs](../justo-rateio-api/README.md)
- [Main README](./README.md)
- [Contributing Guide](./CONTRIBUTING.md)

---

For questions, open an issue or discussion on GitHub!

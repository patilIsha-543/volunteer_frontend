## Backend (Laravel API)

This folder (`backend-starter/`) contains **only the custom API code**. The actual Laravel app will be created in `backend/` using the setup script.

### Setup (Windows / PowerShell)

1. Install **PHP 8.2+** and **Composer**
2. From the project root, run:

```powershell
.\setup-backend.ps1
```

3. Start the API:

```powershell
cd backend
php artisan serve
```

### Default login

- Email: `admin@example.com`
- Password: `password`

### API endpoints

- `POST /api/auth/login` → `{ token }`
- `GET /api/volunteers/stats`
- `GET /api/volunteers?q=&status=&page=&per_page=`
- `POST /api/volunteers` (multipart, `profile_image`)
- `GET /api/volunteers/{id}`
- `POST /api/volunteers/{id}?_method=PUT` (multipart, `profile_image`)
- `PATCH /api/volunteers/{id}/toggle-status`
- `DELETE /api/volunteers/{id}`


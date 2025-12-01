// src/app/core/service/backend-auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BackendAuthService } from './backend-auth.service';

export const backendAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(BackendAuthService);
  const token = auth.getToken();

  // Solo añadimos el header para llamadas a nuestro backend
  const isBackendUrl = req.url.startsWith('http://localhost:8080/');

  if (token && isBackendUrl) {
    const clone = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clone);
  }

  return next(req);
};

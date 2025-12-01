// src/app/core/guards/cliente-auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import Swal from 'sweetalert2';

export const clienteAuthGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }

  // 🔒 No logueado → alerta + redirección al login de clientes
  Swal.fire({
    title: 'Inicia sesión para continuar',
    text: 'Debes iniciar sesión o crear una cuenta para ver tus pedidos.',
    icon: 'info',
    confirmButtonText: 'Ir a iniciar sesión'
  }).then(() => {
    router.navigate(['/login']);
  });

  return false;
};

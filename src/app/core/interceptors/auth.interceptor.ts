import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const auth = inject(AuthService);

  const cloned = req.clone({
    setHeaders: {
      Authorization: `Bearer dummy-jwt-token`
    }
  });

  return next(cloned).pipe(
    catchError((error: HttpErrorResponse) => {
      // Global error handling hook – could be replaced with a toast service
      console.error('Global HTTP error', error);
      if (error.status === 401 || error.status === 403) {
        auth.logout();
      }
      return throwError(() => error);
    })
  );
};


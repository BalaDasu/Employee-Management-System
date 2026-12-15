import { HttpInterceptorFn } from '@angular/common/http';
import { getAuthToken } from '../auth';
import { API_BASE_URL } from './api-base';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = getAuthToken();

  if (!token || !request.url.startsWith(`${API_BASE_URL}/`)) {
    return next(request);
  }

  return next(
    request.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    })
  );
};

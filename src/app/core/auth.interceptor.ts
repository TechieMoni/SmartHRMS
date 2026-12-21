import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const session = localStorage.getItem('smart_hrms_session');
  if (!session) return next(request);

  try {
    const token = JSON.parse(session).token as string;
    return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  } catch {
    return next(request);
  }
};

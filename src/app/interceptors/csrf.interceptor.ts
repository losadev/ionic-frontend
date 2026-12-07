import { HttpInterceptorFn } from '@angular/common/http';

export const csrfInterceptor: HttpInterceptorFn = (req, next) => {

  const token = document.cookie
    .split('; ')
    .find((row) => row.startsWith('XSRF-TOKEN='))
    ?.split('=')[1];

  const clonedReq = req.clone({
    withCredentials: true,
    setHeaders: token ? { 'X-XSRF-TOKEN': decodeURIComponent(token) } : {},
  });

  return next(clonedReq);
};

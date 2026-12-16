import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import {finalize, tap} from 'rxjs';

export const perfMonitorInterceptor: HttpInterceptorFn = (req, next) => {
   const startTime = Date.now();

  return next(req).pipe(

    tap((event) => {

      if (event instanceof HttpResponse) {

        const endTime = Date.now();

        const executionTime = endTime - startTime;

        console.log(
          `${req.method} ${req.urlWithParams} completed in ${executionTime} ms`
        );

      }

    })
  );
};

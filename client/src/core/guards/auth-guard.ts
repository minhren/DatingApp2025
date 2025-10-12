import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AccoutService } from '../services/accout-service';
import { ToastService } from '../services/toast-service';
export const authGuard: CanActivateFn = (route, state) => {
  const accoutService = inject(AccoutService);
  const toast = inject(ToastService);
  if(accoutService.currentUser() ) { 
    return true;
  }
  else{
    if (toast) {
      toast.error('You shall not pass!!!');
    }
    return false;
  }
};

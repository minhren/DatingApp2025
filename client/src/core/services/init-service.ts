import { inject, Injectable } from '@angular/core';
import { AccoutService } from './accout-service';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InitService {
  private accoutService = inject(AccoutService);
  init() {
    const userString = localStorage.getItem('user');
    if (userString) {
      const user = JSON.parse(userString);
      this.accoutService.currentUser.set(user);
      return of(null);
    } else {
      return of(null);
    }
  }
}

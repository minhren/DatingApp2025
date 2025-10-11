import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccoutService } from '../../core/services/accout-service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css'],
})
export class Nav {
  protected accoutService = inject(AccoutService);
  protected creds: any = {};
  protected loginedIn = signal(false);
  login() {
    console.log(this.creds);
    this.accoutService.login(this.creds).subscribe({
      next: (response) => {
        console.log(response);
        this.loginedIn.set(true);
      },
      error: (error) => {
        console.log(error);
        alert(error.message);
      },
    });
  }
  logout() {
    this.accoutService.logout();
    this.creds = {};
  }
}

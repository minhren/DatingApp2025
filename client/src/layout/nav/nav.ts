import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccoutService } from '../../core/services/accout-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ToastService } from '../../core/services/toast-service';
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css'],
})
export class Nav {
  protected accoutService = inject(AccoutService);
  private router = inject(Router);
  private toast = inject(ToastService);
  protected creds: any = {};
  protected loginedIn = signal(false);

  login() {
    console.log(this.creds);
    this.accoutService.login(this.creds).subscribe({
      next: (response) => {
        this.toast.success('Login successful');
        console.log(response);
        // Navigate to the members page after successful login
        this.router.navigateByUrl('/members');
        this.loginedIn.set(true);
      },
      error: (error) => {
        console.log(error);
        this.toast.error('Login failed: ' + error.error);
        // You can also use a simple alert for error notification
        //
        //alert(error.message);
      },
    });
  }
  logout() {
    this.accoutService.logout();
    // Navigate to the home page after logout
    this.router.navigateByUrl('/');
    this.creds = {};
    this.toast.info('You have been logged out');
  }
}

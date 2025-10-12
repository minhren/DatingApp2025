import { Component, inject } from '@angular/core';
import { ApiError } from '../../../types/error';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-server-error',
  imports: [],
  templateUrl: './server-error.html',
  styleUrl: './server-error.css',
})
export class ServerError {
  protected error: ApiError;
  private router = inject(Router);
  protected showDetails = false;
  private location = inject(Location);
  constructor() {
    const navigation = this.router.currentNavigation();
    this.error = navigation?.extras?.state?.['error'] as ApiError;
  }

  detailsToggle() {
    this.showDetails = !this.showDetails;
  }
  goBack() {
    this.location.back(); // Navigate back to the previous page in history
  }
}

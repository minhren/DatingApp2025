import { Component, inject } from '@angular/core';
import { Nav } from '../layout/nav/nav';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  //private accountService = inject(AccoutService);
  //路由器
  protected router = inject(Router);
  //private http = inject(HttpClient);
  //protected readonly title = signal('DatingApp');
  //protected members = signal<User[]>([]);
  // ngOnInit(): void {
  //   this.http.get('https://localhost:5001/api/members').subscribe({
  //     next: (users) => (this.members.set(users), console.log(users)),
  //     error: (err) => console.log(err),
  //     complete: () => console.log('complete the http request'),
  //   });
  // }
  // async ngOnInit() {
  //   //目前不需要这个功能
  //   // this.members.set(await this.getMembers());
  //   //这里不需要了，因为在app.config.ts里面已经初始化了
  //   //this.setCurrentUser();
  // }
  // 这里已经在app.config.ts里面初始化了
  // setCurrentUser() {
  //   const userString = localStorage.getItem('user');
  //   if (userString) {
  //     const user = JSON.parse(userString);
  //     this.accountService.currentUser.set(user);
  //   } else {
  //     return;
  //   }
  // }

  // async getMembers() {
  //   try {
  //     return await lastValueFrom(this.http.get<User[]>('https://localhost:5001/api/members'));
  //   } catch (error) {
  //     console.log(error);
  //     throw error;
  //   }
  // }
}

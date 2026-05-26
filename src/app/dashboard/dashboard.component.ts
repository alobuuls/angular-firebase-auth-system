import { Component } from '@angular/core';
import { Router } from '@angular/router';

// Services
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
import { IUserData } from '../interfaces/user';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styles: []
})
export class DashboardComponent {

  user: IUserData | null = null;

  constructor(
    private _authService: AuthService,
    private _user: UserService,
    private router: Router
  ) {
    this._user.getUser().subscribe(res => this.user = res);
  }

  logOut() {
    this._authService.logOut()
    .then(() => {
      this._user.removeUser();
      this.router.navigate(['/login']);
    })
    .catch(error => console.log(error)
    );
  }
}

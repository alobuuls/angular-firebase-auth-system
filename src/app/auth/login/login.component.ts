import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Services
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';

// Interfaces
import { IUserData, User } from 'src/app/interfaces/user';
import { method } from 'src/app/interfaces/auth_method';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(
    private _authService: AuthService,
    private _user: UserService,
    private router: Router
  ) {}

  form = new FormGroup({
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  onSubmit() {
    if (!this.form.valid) return;
    this._authService.login(this.form.value as User)
    .then(resp => {

      this._user.setUser({
        email: resp?.user?.email
      } as IUserData);

      this.router.navigate(['/dashboard']);
    })
    .catch(error => console.log(error));
  }

  login(platform: method) {
    this._authService.loginWithExternalMethod(platform)
    .then((resp:any) => {
      const { email, displayName: fullname, phoneNumber: phone } = resp.user;
      this._user.setUser({email, fullname, phone});
      this.router.navigate(['/dashboard']);
    })
    .catch(error => console.log(error));
  }
}

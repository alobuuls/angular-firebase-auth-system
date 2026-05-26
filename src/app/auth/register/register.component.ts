import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Services
import { AuthService } from 'src/app/services/auth.service';
import { UserService } from 'src/app/services/user.service';

// Interfafces
import { User } from 'src/app/interfaces/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  constructor(
    private _authService: AuthService,
    private _user: UserService,
    private router: Router
  ) {}

  form = new FormGroup({
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  })

  onSubmit() {
    if (!this.form.valid) return;

    this._authService.register(this.form.value as User)
    .then((resp:any) => {
      this._user.setUser({
        email: resp?.user?.email
      });
      this.router.navigate(['/login']);
    })
    .catch(error => error.code === 'auth/email-already-in-use' && alert('Este correo ya está registrado'));
  }

}

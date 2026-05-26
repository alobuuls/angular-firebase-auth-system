import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/auth';
import firebase from 'firebase/app';

// Interfaces
import { User } from '../interfaces/user';
import { method } from '../interfaces/auth_method';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private afAuth: AngularFireAuth) {}

  register(user: User) {
    return this.afAuth.createUserWithEmailAndPassword(user.email, user.password);
  }

  login(user: User) {
    return this.afAuth.signInWithEmailAndPassword(user.email, user.password);
  }

  loginWithExternalMethod(method: method) {
    const providers: Record<method, any> = {
      github: new firebase.auth.GithubAuthProvider(),
      google: new firebase.auth.GoogleAuthProvider(),
    };

    return this.afAuth.signInWithPopup(providers[method]);
  }

  logOut() {
    return this.afAuth.signOut();
  }

  isAuthenticated(): Promise<boolean> {
    return new Promise(resolve => this.afAuth.onAuthStateChanged(user => resolve(!!user)));
  }
}

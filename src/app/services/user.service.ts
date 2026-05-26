import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// Interfaces
import { IUserData } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})

export class UserService {

  username$: BehaviorSubject<IUserData | null> = new BehaviorSubject<IUserData | null>(null);

  user = {};

  constructor() {
    const stored = localStorage.getItem('user');
    if (stored) {
      this.username$.next(JSON.parse(stored));
    }
  }

  getUser(): Observable<IUserData | null> {
    return this.username$.asObservable();
  }

  setUser(user: IUserData): void {
    localStorage.setItem('user', JSON.stringify(user));
    this.username$.next(user);
  }

  removeUser(): void {
    localStorage.removeItem('user');
  }

}

import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Router} from '@angular/router';

@Service()
export class Auth {
    router = inject(Router);

    private api = 'https://dummyjson.com/auth/login';
    http=inject(HttpClient);
    login(username: string, password: string) {
        return this.http.post<any>(this.api, {
         username: username,
         password: password,
         expiresInMins: 30
        });
    }

    isLoggedIn() {
        return !!localStorage.getItem('token');
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        this.router.navigate(['/login']);
    }

    getRole() {
        return localStorage.getItem('role');
    }
    
    hasRole(role: string) {
        return this.getRole() === role;
    }

}

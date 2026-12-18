import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';
import { CourseDetails } from './course-details/course-details';

export const routes: Routes = [
    {path:'home', component:Home},
    {path : 'courses', component:Courses},
    {path : 'dashboard', 
    component:Dashboard, 
    canActivate: [authGuard],
    children : [
        {path: 'profile', component: Profile},
        {path: 'progress', component: Progress},
        {path: '', redirectTo: 'profile', pathMatch: 'full'}
    ]
     },
    {path : 'login', component:Login},
    {path : 'course-details/:id', component:CourseDetails},
    {path: '', redirectTo: '/home', pathMatch: 'full'}
];


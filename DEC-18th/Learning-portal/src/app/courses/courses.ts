import { Component, inject } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  allCourses = [
  {
    id: 101,
    course: 'Angular Fundamentals',
    category: 'Development',
    duration: '40 hours',
    fee: '₹5,000'
  },
  {
    id: 102,
    course: 'Azure Fundamentals',
    category: 'Cloud',
    duration: '24 hours',
    fee: '₹4,000'
  },
  {
    id: 103,
    course: 'Python Programming',
    category: 'Development',
    duration: '30 hours',
    fee: '₹3,500'
  },
  {
    id: 104,
    course: 'AWS Fundamentals',
    category: 'Cloud',
    duration: '25 hours',
    fee: '₹4,500'
  },
  {
    id: 105,
    course: 'SQL Fundamentals',
    category: 'Database',
    duration: '20 hours',
    fee: '₹3,000'
  },
  {
    id: 106,
    course: 'MongoDB',
    category: 'Database',
    duration: '15 hours',
    fee: '₹2,500'
  }
];

courses=[...this.allCourses]

selectedCategory = 'All';
 
   constructor(private route: ActivatedRoute) {
     this.route.queryParams.subscribe(params => {
       const category = params['Category'];
       if (category && category !== 'All') {
         this.selectedCategory = category;
         this.courses = this.allCourses.filter(course => course.category === category);
       } else {
         this.selectedCategory = 'All';
         this.courses = [...this.allCourses];
       }
     });
   }

}

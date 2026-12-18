import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Course } from '../course';

@Component({
  imports: [],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails {
    
  private route = inject(ActivatedRoute);
  private courseService = inject(Course);

  courseId = this.route.snapshot.paramMap.get('id');

  course = this.courseService.allCourses.find(
    c => c.id == Number(this.courseId)
  );
}

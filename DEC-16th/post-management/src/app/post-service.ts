import { Service, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Service()
export class PostService {
    private http = inject(HttpClient);
    private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
    getPosts() {
    return this.http.get<any[]>(this.apiUrl);
  }

  // GET POST BY ID
  getPostById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // CREATE POST
  createPost(post: any) {
    return this.http.post<any>(this.apiUrl, post);
  }

  // UPDATE POST
  updatePost(id: number, post: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, post);
  }

  // DELETE POST
  deletePost(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

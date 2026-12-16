
import { Component, inject, signal } from '@angular/core';
import { PostService } from '../post-service';

@Component({
  imports: [],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post {

  private postService = inject(PostService);

  posts = signal<any[]>([]);

  // GET ALL
  LoadPosts() {
    this.postService.getPosts().subscribe({
      next: data => {
        console.log('API Response:', data);
        this.posts.set(data);
        console.log(this.posts());
      },
      error: err => console.log(err)
    });
  }

  // GET BY ID
  LoadPostById(id: number) {
    this.postService.getPostById(id).subscribe({
      next: p => {
        this.posts.set([p]);
        console.log(this.posts());
      },
      error: err => console.log(err)
    });
  }

  // POST
  CreatePost(post: any) {
    this.postService.createPost(post).subscribe({
      next: p => {
        this.posts.update(oldPosts => [...oldPosts, p]);
        console.log(this.posts());
      },
      error: err => console.log(err)
    });
  }

  // PUT
  UpdatePost(id: number, post: any) {
    this.postService.updatePost(id, post).subscribe({
      next: p => {
        this.posts.update(oldPosts =>
          oldPosts.map(u => u.id === id ? p : u)
        );
        console.log(this.posts());
      },
      error: err => console.log(err)
    });
  }

  // DELETE
  DeletePost(id: number) {
    this.postService.deletePost(id).subscribe({
      next: () => {
        this.posts.update(oldPosts =>
          oldPosts.filter(u => u.id !== id)
        );
        console.log(this.posts());
      },
      error: err => console.log(err)
    });
  }
}

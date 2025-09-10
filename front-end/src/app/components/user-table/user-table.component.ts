import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [NgFor,NgIf],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.css'
})
export class UserTableComponent implements OnInit{
  // users: User[] | undefined = [];
  users: any[] = [];
  private baseUrl = 'http://localhost:8080/api/users';
  constructor(private http: HttpClient) {}
  ngOnInit(): void {
    this.loadUsers();
  }
  loadUsers(): void {
    this.http.get<User[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.users = data.map(user => ({
          ...user,
          photoUrl: user.photoFileName ? `${this.baseUrl}/photo/${user.photoFileName}` : null
        }));
      },
      error: (err) => {
        console.error('Error loading users:', err);
      }
    });
  }

}

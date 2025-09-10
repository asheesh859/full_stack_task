import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms'; 
import { CommonService } from '../../services/common.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule],
  providers: [CommonService],
  templateUrl: './login.component.html',
 
})
export class LoginComponent implements OnInit {
loginForm!: FormGroup
allowedUsers = [
  { email: 'user@example.com', password: 'password123' },
  { email: 'admin@example.com', password: 'admin123' }
];
  constructor(private formBuiler: FormBuilder, private _route: Router , private _commonService : CommonService) { }
  ngOnInit(): void {

    this.loginForm = this.formBuiler.group({
      email:['',[Validators.email]],
      password : ['',[Validators.minLength(6)]]
    })

  }

  async onSubmit(){
    const formData = this.loginForm.value;
    const user = this.allowedUsers.find(u => u.email === formData.email && u.password === formData.password);
  if (user) {
    alert('Login successful!');
    localStorage.setItem('currentUser', JSON.stringify(user));
    this._route.navigate(['home']);
  } else {
    alert('Invalid email or password');
    this.loginForm.reset({ email: '', password: '' });
  }
    this._route.navigate(['home']);
    console.log(formData);
  }
  
  onClear() {
    this.loginForm.reset({
      email: '',
      password: ''
    });
    this.loginForm.markAsPristine();
    this.loginForm.markAsUntouched();
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.get(key)?.setErrors(null);
    });
  }
}
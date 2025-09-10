import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../services/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HttpClientModule,ReactiveFormsModule, CommonModule,],
  providers: [CommonService],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {


  AddUser!: FormGroup
  skills: Array<any> = [
    { name: 'JavaScript', value: 'javascript' },
    { name: 'Angular', value: 'angular' },
    { name: 'React', value: 'react' },
    { name: 'Node.js', value: 'nodejs' },
    { name: 'Python', value: 'python' }
  ];

  photoPreview: string | ArrayBuffer | null = null;
  isImage: boolean = false;
  username: string = '';

  constructor(private formBuiler: FormBuilder, private _router: Router, private _commonService: CommonService) { }
  ngOnInit(): void {
    this.AddUser = this.formBuiler.group({
      Name: ['', [Validators.required]],
      mobile: ['', Validators.maxLength(10)],
      Address: ['', [Validators.required]],
     
      skills: this.formBuiler.array([], [Validators.required]),
      hobbies: ['']
    })
    const user = localStorage.getItem('currentUser');
    if (user) {
      try {
        this.username = JSON.parse(user).email;
      } catch {
        this.username = '';
      }
    }
  }


  onCheckboxChange(e: any) {
    const skills: FormArray = this.AddUser.get('skills') as FormArray;

    if (e.target.checked) {
      skills.push(this.formBuiler.control(e.target.value));
    } else {
      const index = skills.controls.findIndex(x => x.value === e.target.value);
      skills.removeAt(index);
    }
  }

  onPhotoChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      this.isImage = file.type.startsWith('image/');
      reader.onload = () => {
        this.photoPreview = reader.result;
      };
      reader.readAsDataURL(file);
    } else {
      this.photoPreview = null;
      this.isImage = false;
    }
  }

  onSubmit() {
    const data = this.AddUser.value;
    this._commonService.postData('/api/users', data).subscribe(response => {
      console.log(response);
      alert(response.Message);
      this.ngOnInit();
    }, error => {
      console.log(error);
    })
    console.log(data);
    this._router.navigate(['users']);
  }

  logout() {
    localStorage.removeItem('currentUser');
    this._router.navigate(['login']);
  }


}

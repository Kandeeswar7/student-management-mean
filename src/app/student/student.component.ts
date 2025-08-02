import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
  studentForm!: FormGroup;
  students: any[] = [];
  successMessage: string = '';
  errorMessage: string = '';
  editMode: boolean = false;
  editId: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      course: ['', Validators.required],
      age: ['', Validators.required]
    });

    this.getStudents();
  }

  getStudents(): void {
    this.http.get<any[]>('http://localhost:3000/students').subscribe(data => {
      this.students = data;
    });
  }

  onSubmit(): void {
    const formData = this.studentForm.value;

    if (this.editMode) {
      this.http.put(`http://localhost:3000/students/${this.editId}`, formData).subscribe({
        next: () => {
          this.successMessage = 'Student updated successfully!';
          this.errorMessage = '';
          this.getStudents();
          this.studentForm.reset();
          this.editMode = false;
        },
        error: () => {
          this.errorMessage = 'Failed to update student';
          this.successMessage = '';
        }
      });
    } else {
      this.http.post('http://localhost:3000/students', formData).subscribe({
        next: () => {
          this.successMessage = 'Student added successfully!';
          this.errorMessage = '';
          this.getStudents();
          this.studentForm.reset();
        },
        error: () => {
          this.errorMessage = 'Failed to add student';
          this.successMessage = '';
        }
      });
    }
  }

  deleteStudent(id: string): void {
    this.http.delete(`http://localhost:3000/students/${id}`).subscribe(() => {
      this.getStudents();
    });
  }

  editStudent(student: any): void {
    this.studentForm.patchValue(student);
    this.editId = student._id;
    this.editMode = true;
  }
}

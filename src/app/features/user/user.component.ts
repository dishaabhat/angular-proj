import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Users } from 'src/app/models/Users.model';
import { UsersService } from 'src/app/service/users.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  usersFormGroup: FormGroup = new FormGroup(
    {
      id: new FormControl(0, [Validators.required]),
      username: new FormControl("", [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
        Validators.pattern(/^[a-zA-Z0-9_]+$/)
      ]),
      password: new FormControl("", [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      ]),
      email: new FormControl("", [
        Validators.required, 
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ]),
      role: new FormControl("", [Validators.required]),
    }
  )

  users: Users[] = [];
  filteredUsers: Users[] = [];
  isInsert: boolean = true;
  
  filterForm: FormGroup = new FormGroup({
     nameFilter: new FormControl(""),
     emailFilter: new FormControl(""),
     roleFilter: new FormControl("")  
   });

  constructor(private userService: UsersService) { }

  ngOnInit() {
    this.getUserData();
    this.setupFilters();
  }

private setupFilters() {
  this.filterForm.get('nameFilter')?.valueChanges.subscribe(() => {
    this.applyFilters();
  });
  
  this.filterForm.get('emailFilter')?.valueChanges.subscribe(() => {
    this.applyFilters();
  });

  // ✅ Added subscription for role filter
  this.filterForm.get('roleFilter')?.valueChanges.subscribe(() => {
    this.applyFilters();
  });
}

private applyFilters() {
  const nameFilter = this.filterForm.get('nameFilter')?.value?.toLowerCase() || '';
  const emailFilter = this.filterForm.get('emailFilter')?.value?.toLowerCase() || '';
  const roleFilter = this.filterForm.get('roleFilter')?.value?.toLowerCase() || '';

  this.filteredUsers = this.users.filter(user => {
    const nameMatch = user.username?.toLowerCase().includes(nameFilter);
    const emailMatch = user.email?.toLowerCase().includes(emailFilter);

    // ✅ Exact match for role (if roleFilter is not empty)
    const roleMatch = roleFilter ? user.role?.toLowerCase() === roleFilter : true;

    return nameMatch && emailMatch && roleMatch;
  });
}

clearFilters() {
  this.filterForm.patchValue({
    nameFilter: '',
    emailFilter: '',
    roleFilter: ''   // ✅ also reset role filter
  });
}


  private getUserData() {
    this.userService.get().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = [...data];
      },
      error: (error) => console.log(error),
      complete: () => console.log("user service is called successfully")
    });
  }

  // Simple password hashing method (you can replace with bcryptjs later)
  private hashPassword(password: string): string {
    // For now, we'll use a simple hash. In production, use bcryptjs
    // This is a placeholder - you should install bcryptjs and use proper hashing
    return btoa(password + 'salt123'); // Base64 encoding as temporary solution
  }

  insertData() {
    if (this.usersFormGroup.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    console.log("insert value")

    let user = this.usersFormGroup.value;
    
    // Hash the password before saving
    user.password = this.hashPassword(user.password);
    
    user.createdAt = new Date();
    user.updatedAt = new Date();
    user.isActive = true;

    let userData: Users = user;

    this.userService.save(userData).subscribe({
      next: (data) => alert("User created successfully"),
      error: (error) => console.log(error),
      complete: () => { 
        console.log("user inserted successfully"); 
        this.getUserData();
        this.resetForm();
      }
    });
  }

  deleteUser(id: any) {
    if (confirm('Are you sure you want to delete this user?')) {
      let userId: number = parseInt(id);

      this.userService.delete(userId).subscribe({
        next: (data) => alert("User deleted successfully"),
        error: (error) => console.log(error),
        complete: () => { 
          console.log(`Data is deleted from the database`); 
          this.getUserData(); 
        }
      })
    }
  }

  update() {
    if (this.usersFormGroup.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    console.log("update value")

    let user = this.usersFormGroup.value;
    
    // Hash the password if it has been changed
    if (user.password) {
      user.password = this.hashPassword(user.password);
    }
    
    user.updatedAt = new Date();
    user.isActive = true;

    console.log(user);

    this.userService.update(user).subscribe({
      next: (data) => alert("User updated successfully"),
      error: (error) => console.log(error),
      complete: () => { 
        console.log("user updated successfully"); 
        this.getUserData();
        this.revert();
      }
    });
  }

  getFetchData(user: any) {
    this.isInsert = !this.isInsert;
    console.log(user);
    // Don't include password in the form when editing
    this.usersFormGroup.patchValue({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      password: '' // Clear password field for security
    });
  }

  revert() {
    this.isInsert = !this.isInsert;
    this.resetForm();
  }

  private resetForm() {
    this.usersFormGroup.patchValue({
      id: 0,
      username: "",
      password: "",
      email: "",
      role: ""
    });
    this.usersFormGroup.markAsUntouched();
  }

  private markAllFieldsAsTouched() {
    Object.keys(this.usersFormGroup.controls).forEach(key => {
      this.usersFormGroup.get(key)?.markAsTouched();
    });
  }

  // Validation helper methods for template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.usersFormGroup.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.usersFormGroup.get(fieldName);
    if (field && field.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['email']) return 'Please enter a valid email address';
      if (field.errors['minlength']) {
        const requiredLength = field.errors['minlength'].requiredLength;
        return `${fieldName} must be at least ${requiredLength} characters long`;
      }
      if (field.errors['maxlength']) {
        const requiredLength = field.errors['maxlength'].requiredLength;
        return `${fieldName} must not exceed ${requiredLength} characters`;
      }
      if (field.errors['pattern']) {
        if (fieldName === 'password') {
          return 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)';
        }
        if (fieldName === 'username') {
          return 'Username can only contain letters, numbers, and underscores';
        }
        if (fieldName === 'email') {
          return 'Please enter a valid email format';
        }
      }
    }
    return '';
  }

  // Check if form is valid for button state
  isFormValid(): boolean {
    return this.usersFormGroup.valid;
  }

}
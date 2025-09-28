import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Client } from 'src/app/models/Client.model';
import { ClientService } from 'src/app/service/client.service';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.css']
})
export class ClientComponent {

  clients: Client[] = [];
  filteredClients: Client[] = [];
  isInsert: boolean = true;

  // Enhanced form validation
  clientFormGroup: FormGroup = new FormGroup({
    id: new FormControl(0, [Validators.required]),
    name: new FormControl("", [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[a-zA-Z\s]+$/)
    ]),
    email: new FormControl("", [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    ]),
    phone: new FormControl("", [
      Validators.required,
      Validators.pattern(/^[+]?[\d\s\-()]{10,15}$/)
    ]),
    description: new FormControl("", [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(500)
    ])
  });

  // Filter form
  filterForm: FormGroup = new FormGroup({
    idFilter: new FormControl(""),
    emailFilter: new FormControl(""),
    phoneFilter: new FormControl("")
  });

  constructor(private clientService: ClientService) { }

  ngOnInit() {
    this.get();
    this.setupFilters();
  }

  private setupFilters() {
    this.filterForm.get('idFilter')?.valueChanges.subscribe(() => {
      this.applyFilters();
    });
    
    this.filterForm.get('emailFilter')?.valueChanges.subscribe(() => {
      this.applyFilters();
    });

    this.filterForm.get('phoneFilter')?.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  private applyFilters() {
    const idFilter = this.filterForm.get('idFilter')?.value || '';
    const emailFilter = this.filterForm.get('emailFilter')?.value?.toLowerCase() || '';
    const phoneFilter = this.filterForm.get('phoneFilter')?.value || '';

    this.filteredClients = this.clients.filter(client => {
      // Decrypt for filtering
      const decryptedEmail = this.decryptData(client.email)?.toLowerCase() || '';
      const decryptedPhone = this.decryptData(client.phone) || '';
      
      const idMatch = !idFilter || client.id.toString().includes(idFilter);
      const emailMatch = !emailFilter || decryptedEmail.includes(emailFilter);
      const phoneMatch = !phoneFilter || decryptedPhone.includes(phoneFilter);
      
      return idMatch && emailMatch && phoneMatch;
    });

    // Sort by ID in ascending order
    this.filteredClients.sort((a, b) => a.id - b.id);
  }

  // Simple encryption/decryption methods
  private encryptData(data: string): string {
    // Using Base64 with a simple cipher for demo purposes
    // In production, use proper encryption libraries like CryptoJS
    const key = 'clientSecretKey2024';
    let encrypted = '';
    
    for (let i = 0; i < data.length; i++) {
      const charCode = data.charCodeAt(i) ^ key.charCodeAt(i % key.length);
      encrypted += String.fromCharCode(charCode);
    }
    
    return btoa(encrypted);
  }

  private decryptData(encryptedData: string): string {
    try {
      const key = 'clientSecretKey2024';
      const encrypted = atob(encryptedData);
      let decrypted = '';
      
      for (let i = 0; i < encrypted.length; i++) {
        const charCode = encrypted.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        decrypted += String.fromCharCode(charCode);
      }
      
      return decrypted;
    } catch (error) {
      console.error('Decryption error:', error);
      return encryptedData; // Return original if decryption fails
    }
  }

  insert() {
    if (this.clientFormGroup.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    let clientData = this.clientFormGroup.value;
    
    // Encrypt sensitive data before sending
    clientData.email = this.encryptData(clientData.email);
    clientData.phone = this.encryptData(clientData.phone);
    
    // Add timestamps
    clientData.createdAt = new Date();
    clientData.updatedAt = new Date();
    clientData.isActive = true;

    this.clientService.insert(clientData).subscribe({
      next: (data: any) => alert("Client created successfully"),
      error: (error: any) => {
        console.log(error);
        alert("Error creating client. Please try again.");
      },
      complete: () => { 
        console.log(`Client insertion successful`); 
        this.get();
        this.resetForm();
      }
    });
  }

  update() {
    if (this.clientFormGroup.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    let clientData = this.clientFormGroup.value;
    
    // Encrypt sensitive data before sending
    clientData.email = this.encryptData(clientData.email);
    clientData.phone = this.encryptData(clientData.phone);
    clientData.updatedAt = new Date();

    this.clientService.update(clientData).subscribe({
      next: (data: any) => alert("Client updated successfully"),
      error: (error: any) => {
        console.log(error);
        alert("Error updating client. Please try again.");
      },
      complete: () => { 
        console.log(`Client update successful`); 
        this.get();
        this.revert();
      }
    });
  }

  updateToFillInformation(client: any) {
    this.isInsert = !this.isInsert;

    // Decrypt data for editing
    let clientInfo = {
      id: client.id,
      name: client.name,
      email: this.decryptData(client.email),
      phone: this.decryptData(client.phone),
      description: client.description,
    };

    this.clientFormGroup.patchValue(clientInfo);
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this client?')) {
      this.clientService.delete(id).subscribe({
        next: (data: any) => alert("Client deleted successfully"),
        error: (error: any) => {
          console.log(error);
          alert("Error deleting client. Please try again.");
        },
        complete: () => { 
          console.log(`Client deletion successful`); 
          this.get();
        }
      });
    }
  }

  get() {
    this.clientService.get().subscribe({
      next: (data: any) => {
        this.clients = data;
        this.filteredClients = [...data];
        this.applyFilters(); // Apply current filters to new data
      },
      error: (error: any) => console.log(error),
      complete: () => console.log("Client data fetched successfully"),
    });
  }

  revert() {
    this.isInsert = !this.isInsert;
    this.resetForm();
  }

  private resetForm() {
    this.clientFormGroup.patchValue({
      id: 0,
      name: "",
      email: "",
      phone: "",
      description: ""
    });
    this.clientFormGroup.markAsUntouched();
  }

  private markAllFieldsAsTouched() {
    Object.keys(this.clientFormGroup.controls).forEach(key => {
      this.clientFormGroup.get(key)?.markAsTouched();
    });
  }

  // Validation helper methods for template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.clientFormGroup.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.clientFormGroup.get(fieldName);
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
        if (fieldName === 'name') {
          return 'Name can only contain letters and spaces';
        }
        if (fieldName === 'email') {
          return 'Please enter a valid email format';
        }
        if (fieldName === 'phone') {
          return 'Please enter a valid phone number (10-15 digits)';
        }
      }
    }
    return '';
  }

  // Check if form is valid for button state
  isFormValid(): boolean {
    return this.clientFormGroup.valid;
  }

  clearFilters() {
    this.filterForm.patchValue({
      idFilter: '',
      emailFilter: '',
      phoneFilter: ''
    });
  }

  // Helper method to display decrypted data in template
  getDecryptedEmail(encryptedEmail: string): string {
    return this.decryptData(encryptedEmail);
  }

  getDecryptedPhone(encryptedPhone: string): string {
    return this.decryptData(encryptedPhone);
  }
}
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-vault',
  templateUrl: './vault.component.html',
})
export class VaultComponent implements OnInit {
  vaultForm!: FormGroup;

  activeTab = 'add';
  vaultRecords: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.vaultForm = this.fb.group({
      type: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  generatePassword(): void {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$';
    let password = '';
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.vaultForm.patchValue({
      password: password,
    });
  }
  submit(): void {
    if (this.vaultForm.valid) {
      this.vaultRecords.push({
        ...this.vaultForm.value,
      });
      this.vaultForm.reset();
      this.activeTab = 'details';
    }
  }
  deleteRecord(index: number): void {
    this.vaultRecords.splice(index, 1);
  }
}

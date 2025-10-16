import { Component } from '@angular/core';
import { UserService } from '../../user.service'; // Correct path to the service
import { EmployeeResult } from '../../models/employee.model'; // Correct path to the model

@Component({
  selector: 'app-lookup',
  templateUrl: './lookup.component.html',
  styleUrls: ['./lookup.component.css']
})
export class LookupComponent {
  emailInput: string = '';
  employeeData: EmployeeResult | null = null;
  errorMessage: string = '';

  constructor(private userService: UserService) {}

  onLookup(): void {
    this.errorMessage = '';
    this.employeeData = null;

    if (!this.emailInput) {
      this.errorMessage = 'Please enter an email address.';
      return;
    }

    const result = this.userService.getEmployeeDetails(this.emailInput);

    if (result) {
      this.employeeData = result;
    } else {
      this.errorMessage = `No employee found with the email: ${this.emailInput}`;
    }
  }
}
import { Injectable } from '@angular/core';
import { EmployeeResult } from './models/employee.model'; // Make sure you created this model file

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // Raw employee data
  private employees = [
    { email_id: 'john.doe@abc-company.com', employee_id: 'EMP001', name: 'John Doe', designation: 'Senior Consultant', employee_level: 'Senior IC', department: 'IT' },
    { email_id: 'mary.smith@abc-company.com', employee_id: 'EMP002', name: 'Mary Smith', designation: 'Engineering Manager', employee_level: 'Manager', department: 'Engineering' },
    { email_id: 'kevin.brown@abc-company.com', employee_id: 'EMP003', name: 'Kevin Brown', designation: 'Software Engineer', employee_level: 'IC', department: 'IT' },
    { email_id: 'amanda.tan@abc-company.com', employee_id: 'EMP004', name: 'Amanda Tan', designation: 'Lead Consultant', employee_level: 'Senior IC', department: 'Operations' },
    { email_id: 'rakesh.patel@abc-company.com', employee_id: 'EMP005', name: 'Rakesh Patel', designation: 'Associate Consultant', employee_level: 'IC', department: 'Finance' }
  ];

  // Raw policy data
  private policies = [
    { level: 'Manager', limit: 10000, items: ['Apple MacBook', 'Company Car & associated expenses'] },
    { level: 'Senior IC', limit: 10000, items: ['Apple MacBook', 'Company Car (with justification)'] },
    { level: 'IC', limit: 3000, items: ['Lenovo Laptop'] }
  ];

  constructor() { }

  // Main lookup function
  getEmployeeDetails(email: string) {
    const employee = this.employees.find(emp => emp.email_id.toLowerCase() === email.toLowerCase());

    if (!employee) {
      return null;
    }

    const policy = this.policies.find(p => p.level === employee.employee_level);

    if (!policy) {
      return null;
    }

    const result: EmployeeResult = {
      employee_email: employee.email_id,
      employee_name: employee.name,
      employee_level: employee.employee_level,
      purchase_limit: policy.limit,
      approved_items: policy.items
    };

    return result;
  }
}
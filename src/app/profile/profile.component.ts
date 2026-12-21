import { Component, OnInit } from '@angular/core';

interface ProfileDetails {
  name: string;
  role: string;
  department: string;
  employeeId: string;
  manager: string;
  joined: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
}

@Component({ selector: 'app-profile', templateUrl: './profile.component.html' })
export class ProfileComponent implements OnInit {
  tab: 'Overview' | 'Payslips' | 'Activity' = 'Overview';
  editing = false;
  error = '';
  success = '';

  profile: ProfileDetails = {
    name: 'Vimal Dhanajeyan',
    role: 'Senior Developer',
    department: 'Engineering',
    employeeId: 'E100',
    manager: 'Meera Nair',
    joined: '12 Mar 2022',
    email: 'vimal.dhanajeyan@acme.com',
    phone: '+91 98765 43210',
    location: 'Chennai, India',
    bio: 'Senior developer focused on building dependable digital workplace experiences.'
  };

  editProfile: ProfileDetails = { ...this.profile };

  payslips = [
    { month: 'November 2026', net: '₹ 72,400', gross: '₹ 84,200', deductions: '₹ 11,800', status: 'Paid' },
    { month: 'October 2026', net: '₹ 72,400', gross: '₹ 84,200', deductions: '₹ 11,800', status: 'Paid' },
    { month: 'September 2026', net: '₹ 70,150', gross: '₹ 82,100', deductions: '₹ 11,950', status: 'Paid' }
  ];

  activity = [
    { title: 'Updated profile information', detail: 'Personal details', date: 'Today, 10:42 AM', tone: 'bg-brand-soft text-brand' },
    { title: 'Payslip downloaded', detail: 'November 2026', date: '4 Dec 2026', tone: 'bg-mint/20 text-ink' },
    { title: 'Leave request submitted', detail: 'Casual leave', date: '28 Nov 2026', tone: 'bg-sun/35 text-ink' }
  ];

  ngOnInit(): void {
    const saved = localStorage.getItem('smart_hrms_profile');
    if (saved) {
      try {
        this.profile = { ...this.profile, ...JSON.parse(saved) };
        this.editProfile = { ...this.profile };
      } catch {}
    }
  }

  get initials(): string {
    return this.profile.name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  }

  startEdit(): void {
    this.editProfile = { ...this.profile };
    this.error = '';
    this.success = '';
    this.editing = true;
  }

  cancelEdit(): void {
    this.editProfile = { ...this.profile };
    this.error = '';
    this.editing = false;
  }

  saveEdit(): void {
    this.error = '';
    this.success = '';

    if (!this.editProfile.name.trim()) { this.error = 'Name is required.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.editProfile.email)) { this.error = 'Enter a valid work email.'; return; }
    if (!/^\+?[0-9 ()-]{8,20}$/.test(this.editProfile.phone)) { this.error = 'Enter a valid phone number.'; return; }

    this.profile = { ...this.editProfile };
    localStorage.setItem('smart_hrms_profile', JSON.stringify(this.profile));
    this.editing = false;
    this.success = 'Profile updated successfully.';
  }

  downloadPayslip(payslip: { month: string; net: string; gross: string; deductions: string }): void {
    const content = `Smart HRMS Payslip\nMonth: ${payslip.month}\nName: ${this.profile.name}\nEmployee ID: ${this.profile.employeeId}\nGross pay: ${payslip.gross}\nDeductions: ${payslip.deductions}\nNet pay: ${payslip.net}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `payslip-${payslip.month.toLowerCase().replace(/\s+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }
}

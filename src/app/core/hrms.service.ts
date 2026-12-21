import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface LeaveRequest {
  type: string;
  dates: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  days?: number;
  halfDay?: 'First half' | 'Second half';
}
export interface ApprovalItem { id: number; name: string; kind: 'Leave' | 'Expense' | 'WFH'; detail: string; status: 'Pending' | 'Approved' | 'Rejected'; }
export interface ShiftRow { name: string; s: string[]; }

@Injectable({ providedIn: 'root' })
export class HrmsService {
  private leaveRequests: LeaveRequest[] = [
    { type: 'Sick', dates: '2 Nov', status: 'Approved' },
    { type: 'Casual', dates: '18–19 Oct', status: 'Approved' },
    { type: 'Earned', dates: '5 Sep', status: 'Rejected' }
  ];

  private approvals: ApprovalItem[] = [
    { id: 1, name: 'Priya S', kind: 'Leave', detail: 'Casual leave, 12–13 Dec', status: 'Pending' },
    { id: 2, name: 'Rahul M', kind: 'WFH', detail: 'Work from home, 14 Dec', status: 'Pending' },
    { id: 3, name: 'Divya R', kind: 'Expense', detail: 'Client travel ₹ 3,200', status: 'Pending' },
    { id: 4, name: 'Karthik V', kind: 'Leave', detail: 'Sick leave, 9 Dec', status: 'Approved' }
  ];

  private shiftRows: ShiftRow[] = [
    { name: 'Priya S', s: ['Morning', 'Morning', 'Morning', 'Morning', 'Morning', 'Off', 'Off'] },
    { name: 'Rahul M', s: ['Evening', 'Evening', 'Evening', 'Evening', 'Evening', 'Off', 'Off'] },
    { name: 'Divya R', s: ['Night', 'Night', 'Night', 'Off', 'Off', 'Night', 'Night'] },
    { name: 'Karthik V', s: ['Morning', 'Morning', 'Off', 'Morning', 'Morning', 'Morning', 'Off'] }
  ];

  getLeaveRequests(): Observable<LeaveRequest[]> { return of([...this.leaveRequests]); }
  applyLeave(request: LeaveRequest): Observable<LeaveRequest[]> { this.leaveRequests = [request, ...this.leaveRequests]; return of([...this.leaveRequests]); }
  cancelLeave(request: LeaveRequest): Observable<LeaveRequest[]> {
    this.leaveRequests = this.leaveRequests.filter(item => item !== request);
    return of([...this.leaveRequests]);
  }

  getApprovals(): Observable<ApprovalItem[]> { return of([...this.approvals]); }
  updateApproval(id: number, status: ApprovalItem['status']): Observable<ApprovalItem[]> {
    this.approvals = this.approvals.map(i => i.id === id ? { ...i, status } : i);
    return of([...this.approvals]);
  }

  getShiftRows(): Observable<ShiftRow[]> { return of(this.shiftRows.map(r => ({ name: r.name, s: [...r.s] }))); }
  updateShiftRows(rows: ShiftRow[]): Observable<ShiftRow[]> { this.shiftRows = rows; return of([...rows]); }
}

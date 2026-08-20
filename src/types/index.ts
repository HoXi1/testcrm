export type AppointmentStatus = 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled' | 'NoShow';
export type InvoiceStatus = 'Draft' | 'Sent' | 'PartiallyPaid' | 'Paid' | 'Overdue' | 'Cancelled';
export type UserRole = 'Admin' | 'Doctor' | 'Receptionist';
export type PaymentMethod = 'Cash' | 'Card' | 'BankTransfer' | 'Insurance';
export type Gender = 'Male' | 'Female' | 'Other';
export interface User { id:string; fullName:string; email:string; role:UserRole; phone?:string }
export interface AuthResponse { token:string; user:User }
export interface Patient { id:string; firstName:string; lastName:string; email?:string; phone:string; dateOfBirth?:string; gender?:Gender; address?:string; city?:string; nationalId?:string; notes?:string; isActive:boolean; createdAt:string }
export interface Appointment { id:string; patientId:string; patientName:string; doctorId:string; doctorName:string; startsAt:string; endsAt:string; status:AppointmentStatus; reason:string; notes?:string; roomNumber?:string }
export interface MedicalRecord { id:string; patientId:string; title:string; description:string; diagnosis?:string; allergies?:string; toothNumber?:string; recordDate:string }
export interface Treatment { id:string; patientId:string; serviceId:string; serviceName:string; doctorId:string; doctorName:string; appointmentId?:string; toothNumber?:string; performedAt:string; notes?:string; price:number }
export interface Service { id:string; name:string; code:string; description?:string; price:number; durationMinutes:number; category:string; isActive:boolean }
export interface InvoiceItem { id:string; serviceId?:string; description:string; quantity:number; unitPrice:number; lineTotal:number }
export interface Payment { id:string; amount:number; paidAt:string; method:PaymentMethod; reference?:string }
export interface Invoice { id:string; invoiceNumber:string; patientId:string; patientName:string; issuedAt:string; dueDate:string; status:InvoiceStatus; subtotal:number; taxRate:number; taxAmount:number; total:number; amountPaid:number; notes?:string; items:InvoiceItem[]; payments:Payment[] }
export interface PagedResult<T> { items:T[]; page:number; pageSize:number; totalCount:number; totalPages:number }
export interface DashboardStats { totalPatients:number; appointmentsToday:number; appointmentsThisWeek:number; revenueThisMonth:number; outstandingAmount:number; newPatientsThisMonth:number }
export interface RevenuePoint { month:string; revenue:number }
export const appointmentStatusLabels:Record<AppointmentStatus,string>={Scheduled:'Zakazan',Confirmed:'Potvrđen',Completed:'Završen',Cancelled:'Otkazan',NoShow:'Nije došao'};
export const invoiceStatusLabels:Record<InvoiceStatus,string>={Draft:'Nacrt',Sent:'Poslana',PartiallyPaid:'Djelimično plaćena',Paid:'Plaćena',Overdue:'Dospjela',Cancelled:'Otkazana'};
export const userRoleLabels:Record<UserRole,string>={Admin:'Administrator',Doctor:'Doktor',Receptionist:'Recepcionar'};
export const paymentMethodLabels:Record<PaymentMethod,string>={Cash:'Gotovina',Card:'Kartica',BankTransfer:'Bankovni transfer',Insurance:'Osiguranje'};
export const genderLabels:Record<Gender,string>={Male:'Muški',Female:'Ženski',Other:'Drugo'};

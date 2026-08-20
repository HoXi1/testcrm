import { format, parseISO } from 'date-fns';
import { bs } from 'date-fns/locale';
export const formatCurrency=(value:number)=>new Intl.NumberFormat('bs-BA',{style:'currency',currency:'BAM',minimumFractionDigits:2}).format(value).replace('BAM','KM');
const toDate=(value:string|Date)=>typeof value==='string'?parseISO(value):value;
export const formatDate=(value?:string|Date)=>value?format(toDate(value),'dd.MM.yyyy',{locale:bs}):'—';
export const formatTime=(value?:string|Date)=>value?format(toDate(value),'HH:mm',{locale:bs}):'—';
export const formatDateTime=(value?:string|Date)=>value?format(toDate(value),'dd.MM.yyyy. HH:mm',{locale:bs}):'—';
export const initials=(name:string)=>name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();

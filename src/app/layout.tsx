import type { Metadata } from 'next'; import './globals.css'; import { AuthProvider } from '@/lib/auth';
export const metadata:Metadata={title:'DentalCRM',description:'CRM za stomatološke ordinacije'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bs"><head><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" /></head><body><AuthProvider>{children}</AuthProvider></body></html>}

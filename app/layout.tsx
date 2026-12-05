import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'ShemFlix | Movies & Series', description:'Discover movies, anime and series on ShemFlix.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

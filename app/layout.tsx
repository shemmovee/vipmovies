import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ShemMovee | Movies & Series', description: 'Discover movies, anime and series on ShemMovee.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }

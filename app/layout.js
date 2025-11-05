import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './ThemeContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Restaurant Finder - Discover Best Food Around You',
  description: 'Find the best restaurants near you with ratings, reviews and directions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
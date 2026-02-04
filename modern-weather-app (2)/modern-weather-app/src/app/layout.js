import './globals.css'

export const metadata = {
  title: 'Modern Weather App',
  description: 'Get real-time weather updates for any city worldwide',
  keywords: ['weather', 'forecast', 'temperature', 'climate'],
  authors: [{ name: 'Weather App' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  )
}

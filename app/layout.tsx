import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Invoice Expense Splitter — Split shared expenses across client invoices',
  description: 'Automatically allocate shared business expenses to client invoices based on time and project allocation. Built for freelancers, consultants, and agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="67744da2-2cfb-455f-9c37-80927098f95e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

import "./globals.css";

export const metadata = { 
  title: "Wedding Planner Pro | Full-Service Wedding Planning",
  description: "Wedding Planner Pro offers full-service planning, day-of coordination, and destination weddings. Explore galleries, trusted vendors, tailored timelines, and pricing packages.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
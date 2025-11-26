import "./globals.css";

export const metadata = { 
  title: "DesignStudio Pro | Your Creative Graphic Design Agency",
  description: "Explore DesignStudio Pro's graphic design services including branding, web design, packaging, and illustration. Discover our portfolio, case studies, and talented team.",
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
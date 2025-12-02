import "./globals.css";

export const metadata = {
  title: "SOSA Consulting & Services",
  description: "Career · Training · Consulting",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

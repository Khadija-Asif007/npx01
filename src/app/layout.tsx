import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Next.js 15 Website",
  description: "Simple 3 page website with Next.js and Tailwind CSS",
};

// rafce structure
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <nav className="bg-blue-600 text-white p-4 flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto p-6">{children}</main>
      </body>
    </html>
  );
};

export default RootLayout;

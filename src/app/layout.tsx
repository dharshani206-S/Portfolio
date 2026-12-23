import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Professional 3D portfolio of Dharshani Sivapakasam — Technology & Solutions Enthusiast | AI-Enabled Development, Business Understanding & Client Engagement.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-[#0a192f] selection:text-[#f8f7f4]">
        {children}
      </body>
    </html>
  );
}

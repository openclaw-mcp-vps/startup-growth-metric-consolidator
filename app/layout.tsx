import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Growth Metric Consolidator",
  description: "Unified dashboard for startup growth metrics. Connect analytics tools, payment processors, and databases into one powerful view."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c6f2a272-6d17-4690-8771-9d692491ab85"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

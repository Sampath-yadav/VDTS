import "./globals.css";

export const metadata = {
  title: "VDTS — Incident Management System | Case Study",
  description:
    "Designing a centralized ticket management platform for streamlined incident resolution across organizations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 font-sans antialiased">
        {/* ── Navbar Space ── */}
        <div id="navbar-slot" className="h-[72px] w-full" />

        <main>{children}</main>

        {/* ── Footer Space ── */}
        <div id="footer-slot" className="h-[80px] w-full" />
      </body>
    </html>
  );
}

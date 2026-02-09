import { Header } from "@/components/layout/header";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-navy-50">
      <Header />
      <main>{children}</main>
    </div>
  );
}

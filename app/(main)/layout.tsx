import Header from "../_components/Header";
import Footer from "../_components/Footer";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="mt-21 min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

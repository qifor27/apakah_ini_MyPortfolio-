/* eslint-disable react/prop-types */
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { StarBackground } from "./StarBackground";
import { ThemeToggle } from "./ThemeToggle";

export const PageLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <StarBackground />
      <Navbar />
      <main className="relative pt-28 pb-16 px-4 text-left">{children}</main>
      <Footer />
    </div>
  );
};

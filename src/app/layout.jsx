import "./globals.css";

export const metadata = {
  title: "LSSC – Industry Demand Registration Portal",
  description:
    "Register your manpower requirements with the Leather Sector Skill Council for skilled workforce sourcing, mobilisation and future workforce planning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

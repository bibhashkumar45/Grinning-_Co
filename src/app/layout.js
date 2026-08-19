import "./globals.css";

export const metadata = {
  title: "Map / Slow | Take the scenic route",
  description: "A beautiful paper atlas for people who would rather get a little lost.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

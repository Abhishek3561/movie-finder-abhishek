import "./globals.css";

export const metadata = {
  title: "Movie Finder",
  description: "Discover movies you'll love",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
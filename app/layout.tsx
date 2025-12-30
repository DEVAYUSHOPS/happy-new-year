// app/layout.tsx
import "./globals.css";
import { MusicProvider } from "@/context/MusicContext";

export const metadata = {
  title: "For You ❤️",
  description: "11 months. One love. A lifetime to go.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MusicProvider>
          {children}
        </MusicProvider>
      </body>
    </html>
  );
}

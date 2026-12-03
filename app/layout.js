import "./globals.css";

export const metadata = {
  title: "WHAT HAPPENS NEXT?",
  description:
    "One discovery can change the next five years. Five speculative futures after the Anthropic × Cloudflare post-quantum story.",
  openGraph: {
    title: "WHAT HAPPENS NEXT?",
    description: "One discovery can change the next five years.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "WHAT HAPPENS NEXT?" },
};

export const viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

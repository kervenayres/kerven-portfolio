import "./globals.css";

export const metadata = {
  title: "Kerven Ayres — Video Editor",
  description:
    "Video editor with 6 years of experience. Dynamic, informative editing for educational and curiosity-driven content. Available worldwide.",
  openGraph: {
    title: "Kerven Ayres — Video Editor",
    description:
      "Dynamic, informative video editing. 6 years of experience. Available in PT & EN.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="film-grain">{children}</body>
    </html>
  );
}

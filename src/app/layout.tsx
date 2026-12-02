import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Jayesh Dengada — Senior AI Engineer & GenAI Architect",
  description:
    "Portfolio of Jayesh Dengada — Senior AI Engineer & GenAI Architect with 10+ years of experience in Azure OpenAI, RAG, Agentic AI, .NET, Python, and Cloud-Native Architecture.",
  openGraph: {
    title: "Jayesh Dengada — Senior AI Engineer & GenAI Architect",
    description:
      "Transforming Generative AI concepts into secure, scalable, production-ready enterprise solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('jd-theme');
                  if (theme === 'light') document.documentElement.classList.add('light');
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased selection:bg-sky-400/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}

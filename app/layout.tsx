import type { ReactNode } from "react";

export const metadata = {
  title: "Vercel BBP Test App",
  description: "Owned dummy test deployment for authorized HackerOne research",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        {children}
      </body>
    </html>
  );
}

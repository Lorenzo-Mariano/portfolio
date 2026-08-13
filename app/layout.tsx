import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.scss";
import Navbar from "./navbar";
import { cookies } from "next/headers";

const raleway = Raleway({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lorenzo Mariano's Web Dev Portfolio",
  description: "About me, my projects and experience.",
};

export type Themes =
  | "rose-pine"
  | "gruvbox-material-dark"
  | "ayaka"
  | "catppuccin-frappe"
  | "flexoki-dark"
  | "github-dark"
  | "miasma";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const theme = await cookies().then((res) => res.get("theme"));

  return (
    <html lang="en" className={raleway.className}>
      <body data-theme={theme ? theme.value : "rose-pine"}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

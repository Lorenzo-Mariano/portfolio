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

// le problem last time; selecting theme from form didn't quite refresh
// the page, it would seem.kfjasdlk;fsafsdafjasdjfklsjfljdslkfdjaldsfklajflkjdsfldjlkjflk;sjfsdj
export type Themes = "rose-pine" | "gruvbox-material-dark";

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const theme = await cookies().then((res) => res.get("theme"));

  return (
    <html lang="en" className={raleway.className}>
      <body data-theme={theme ? theme : "rose-pine"}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

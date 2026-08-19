import Link from "next/link";
import styles from "./navbar.module.scss";
import Form from "next/form";
import { Themes } from "./layout";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Themes />
      <Link href={"/"}>Home</Link>
      <Link href={"/projects"}>Projects</Link>
      <Link href={"/certificates"}>Certificates</Link>
      {/* <Link href={"#themes"}>button</Link> */}
      <button command="show-modal" commandfor="themes">
        Themes
      </button>
    </nav>
  );
}

function Themes() {
  return (
    <dialog id="themes">
      <Form
        action={async (formData: FormData) => {
          "use server";

          console.log(formData);

          const theme = formData.get("theme") as Themes;
          console.log(theme);

          await cookies().then((store) =>
            store.set("theme", theme, {
              path: "/",
            }),
          );
          redirect("/");
        }}
      >
        <h2>balblablabla set theme here or smth</h2>
        <input name="theme" value="gruvbox-material-dark" type="submit" />
        <input name="theme" value="rose-pine" type="submit" />
        <input name="theme" value="ayaka" type="submit" />
        <input name="theme" value="catppuccin-frappe" type="submit" />
        <input name="theme" value="flexoki-dark" type="submit" />
        <input name="theme" value="github-dark" type="submit" />
        <input name="theme" value="miasma" type="submit" />
      </Form>
      <button commandfor="themes" command="close">
        Close
      </button>
    </dialog>
  );
}

import Image from "next/image";
import styles from "./page.module.scss";
import Link from "next/link";
import Form from "next/form";
import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { Themes } from "./layout";
import { redirect } from "next/navigation";

export default function Home() {
  async function setTheme(formData: FormData) {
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
  }

  return (
    <div className={styles.page}>
      <Form action={setTheme}>
        <h2>balblablabla set theme here or smth</h2>
        <input name="theme" value="gruvbox-material-dark" type="submit" />
        <input name="theme" value="rose-pine" type="submit" />
      </Form>
      <main className={styles.content}>
        <Image
          className={styles.me}
          loading="eager"
          src="/capstone.jpg"
          width={935}
          height={1920}
          alt="my face"
        />
        <section className="intro">
          <h1>{"I'm Lorenzo Mariano"}</h1>
          <h2>About Me</h2>
          <p>
            I&apos;m Lorenzo Mariano. I am a passionate developer with a strong
            interest in learning and exploring new technologies. My interests
            span across programming, design, and interactive media. In my free
            time, I enjoy working on creative side projects, honing my skills,
            and engaging with projects that challenge my problem-solving
            abilities.
          </p>
        </section>
        <section className="links">
          <Link href="https://github.com/Lorenzo-Mariano">My GitHub</Link>
        </section>
        <h3>Technical Skills</h3>
        <ul>
          <li>TypeScript</li>
          <li>Git VCS</li>
        </ul>
        <h3>Soft Skills</h3>
        <ul>
          <li>Communication</li>
          <li>asdfsadfs</li>
        </ul>

        <section className={styles.experience}>
          <h3>My Experience</h3>
          jobjobjob
        </section>
        <section className="projects">
          <h1>sdlkfjksj</h1>
        </section>
      </main>
    </div>
  );
}

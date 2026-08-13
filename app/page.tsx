import Image from "next/image";
import styles from "./page.module.scss";
import Link from "next/link";
import Form from "next/form";
import { cookies } from "next/headers";
import { Themes } from "./layout";
import { redirect } from "next/navigation";

// commit add themes, make buttns work, etc.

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
        <input name="theme" value="ayaka" type="submit" />
        <input name="theme" value="catppuccin-frappe" type="submit" />
        <input name="theme" value="flexoki-dark" type="submit" />
        <input name="theme" value="github-dark" type="submit" />
        <input name="theme" value="miasma" type="submit" />
      </Form>
      <main className={styles.content}>
        <Image
          className={styles.me}
          loading="eager"
          src="/capstone.jpg"
          width={935}
          height={945}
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
        <section className={styles.links}>
          <Link href="https://github.com/Lorenzo-Mariano">My GitHub</Link>
          <Link href="">lc.mariano.dev@gmail.com</Link>
        </section>
        <h2>My Skills</h2>
        <section className={styles.mySkills}>
          <section className="technical-skills">
            <h3>Technical Skills</h3>
            <ul>
              <li>TypeScript</li>
              <li>Next.js</li>
              <li>Laravel</li>
              <li>Git VCS</li>
            </ul>
          </section>
          <section className="soft-skills">
            <h3>Soft Skills</h3>
            <ul>
              <li>Flexibility</li>
              <li>Communication</li>
              <li>Time Management</li>
              <li>Teamwork</li>
            </ul>
          </section>
        </section>

        <section className={styles.experience}>
          <h2>My Experience</h2>
          jobjobjob
        </section>
        <section className="projects">
          <h2>My Projects</h2>
          <ul>
            <li>Aniwiki</li>
            <li>Capstone Project</li>
            <li>Another one to sweeten the deal idk</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

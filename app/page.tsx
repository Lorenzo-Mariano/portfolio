import Image from "next/image";
import Link from "next/link";
import Form from "next/form";
import styles from "./page.module.scss";
import { Themes } from "./layout";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1>TODO: Once back add these things:</h1>
      <ul>
        <li>Polish (polska gurom!!) theme colors</li>
        <li>Add projects</li>
        <li>Make it responsive</li>
        <li>Add certs</li>
      </ul>
      <main className={styles.content}>
        <section className={styles.intro}>
          <div>
            <Image
              className={styles.me}
              loading="eager"
              src="/capstone.jpg"
              width={935}
              height={945}
              alt="my face"
            />
          </div>
          <div className={styles.text}>
            <h1>{"I'm Lorenzo Mariano"}</h1>
            <h2>About Me</h2>
            <p>
              I&apos;m Lorenzo Mariano. I am a passionate developer with a
              strong interest in learning and exploring new technologies. My
              interests span across programming, design, and interactive media.
              In my free time, I enjoy working on creative side projects, honing
              my skills, and engaging with projects that challenge my
              problem-solving abilities.
            </p>
            <section className={styles.links}>
              <Link href="https://github.com/Lorenzo-Mariano">My GitHub</Link>
              <Link href="">lc.mariano.dev@gmail.com</Link>
            </section>
          </div>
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
          <h2>Education & Experience</h2>
          <ul>
            <li>
              <div>
                <h3>Eurasia Research Pharma Corporation</h3>
                <p>San Leonardo, Nueva Ecija</p>
                <p>Dec 2025 - April 2026</p>
                <p>Software Developer</p>
                <p>Intern</p>
              </div>
            </li>
            <li>
              <div>
                <h3>PHINMA Araullo University</h3>
                <p>Cabanatuan City, Nueva Ecija</p>
                <p>Aug 2022 - April 2026</p>
                <p>BSc Information Technology</p>
                <p>Major in Systems Development</p>
              </div>
            </li>
          </ul>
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

function ThemeSelect() {
  return (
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
  );
}

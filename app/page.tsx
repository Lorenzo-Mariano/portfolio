import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.scss";
import { projects } from "./projects/projects";

export default function Home() {
    return (
        <div className={styles.page}>
            <main className={styles.content}>
                <section className={styles.intro}>
                    <div className={styles.imgWrapper}>
                        <Image
                            className={styles.me}
                            loading="eager"
                            src="/capstone.jpg"
                            width={935}
                            height={945}
                            alt="my face"
                        />
                    </div>
                    <h1>{"I'm Lorenzo Mariano"}</h1>
                    <h2>About Me</h2>
                    <p>
                        I&apos;m Lorenzo Mariano. I am a passionate developer
                        with a strong interest in learning and exploring new
                        technologies. My interests span across programming,
                        design, and video games. In my free time, I enjoy
                        working on creative side projects, honing my skills, and
                        engaging with projects that challenge my problem-solving
                        abilities.
                    </p>
                    <section className={styles.links}>
                        <Link href="https://github.com/Lorenzo-Mariano">
                            My GitHub
                        </Link>
                        <a href="mailto:lc.mariano.dev@gmail.com">
                            lc.mariano.dev@gmail.com
                        </a>
                    </section>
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
                            <h3>Eurasia Research Pharma Corporation</h3>
                            <p>San Leonardo, Nueva Ecija</p>
                            <p>Dec 2025 - April 2026</p>
                            <p>Software Developer</p>
                            <p>Intern</p>
                        </li>
                        <li>
                            <h3>PHINMA Araullo University</h3>
                            <p>Cabanatuan City, Nueva Ecija</p>
                            <p>Aug 2022 - April 2026</p>
                            <p>BSc Information Technology</p>
                            <p>Major in Systems Development</p>
                        </li>
                    </ul>
                </section>
                <section className={styles.projects}>
                    <h2>My Projects</h2>
                    <ul>
                        {projects.map((project) => (
                            <li key={project.slug}>
                                <Link href={`/projects#${project.slug}`}>
                                    {project.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </div>
    );
}

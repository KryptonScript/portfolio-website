import { FiGithub } from "react-icons/fi";
import { FaExternalLinkAlt } from "react-icons/fa";
import { TiltCard } from "@/components/TiltCard";

export const metadata = {
  title: "Little Projs",
};

const littleProjects = [
  {
    title: "A story of Jesus",
    description: "A website showing story of Jesus christ.",
    href: "https://jesusstory.netlify.app/",
    repo: "https://github.com/KryptonScript/prodigy-internship/tree/main/Web-Dev/task-1-responsive-landing-page",
  },
  {
    title: "Classic Stopwatch",
    description:
      "A stopwatch web application made with HTML, CSS and JavaScript. It helps track time in HH:MM:SS:CC formate implying Hours:Minutes:Second:Centiseconds. You can also take laps",
    technologies: ["HTML", "CSS", "JS"],
    href: "https://classic-stopwatch.netlify.app/",
    repo: "https://github.com/KryptonScript/prodigy-internship/tree/main/Web-Dev/task-2-stopwatch-web-application",
  },
  {
    title: "Tic-Tac-Toe",
    description:
      "Tic-Tac-Toe web application game with an option of two players game or play with AI. ",
    technologies: ["HTML", "CSS", "JS"],
    href: "https://tictactoexoox.netlify.app/",
    repo: "https://github.com/KryptonScript/prodigy-internship/tree/main/Web-Dev/task-3-tic-tac-toe-web-application",
  },
  {
    title: "Weather App",
    description:
      "This weather app informs the weather condition of a city you want or based on your current location.",
    technologies: ["HTML", "CSS", "JS"],
    href: "https://weathercheckkr.netlify.app/",
    repo: "https://github.com/KryptonScript/prodigy-internship/tree/main/Web-Dev/task-5-weather-app",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Personal portfolio website made with HTML, CSS and JS. It contains description about myself and little website projects I have made.",
    technologies: ["HTML", "CSS", "JS"],
    href: "https://portfolio-krypton.netlify.app/",
    repo: "https://github.com/KryptonScript/prodigy-internship/tree/main/Web-Dev/task-4-personal-portfolio-website",
  },
];

export default function Test() {
  return (
    <>
      <h1 className="text-center text-3xl mt-5 underline">
        Little projects made so far
      </h1>
      <div className="cardContainer grid md:grid-cols-2 gap-6 m-10 ">
        {littleProjects.map((item) => (
          <TiltCard
            key={item.title}
            className="web relative overflow-hidden rounded-xl border border-black/10 dark:border-white/20 transition-transform hover:-translate-y-1 hover:shadow-md card-surface h-64 md:h-72"
          >
            <iframe
              src={item.href}
              title={`${item.title} preview`}
              className="absolute inset-0 border-0 h-64 w-full rounded-lg md:h-72"
              loading="lazy"
              sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
            />
            <div className="absolute bg-black inset-x-0 bottom-0 translte-y-full group-hover:translate-y-0 transition-transform duration-300">
              <div className="glass border-t border-black/10 dark:border-white/10 bg-background/80 backdrop-blur px-4 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3
                      className="text-base text-foreground font-semibold truncate "
                      title={item.title}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-0 5 text-xs  text-foreground line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-base shrink-0">
                    {item.href && (
                      <a
                        className="no-underline hover:underline underline-offset-4 decoration-accent hover:text-accent"
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open live site"
                        title="Open live site"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                    {item.repo && (
                      <a
                        className="no-underline hover:underline underline-offset-4 decoration-accent hover:text-accent"
                        href={item.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open source code on GitHub"
                        title="Open source code on GitHub"
                      >
                        <FiGithub />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </>
  );
}

import { type MetaFunction, json } from "@remix-run/node";
import { isRouteErrorResponse, useRouteError, useLoaderData } from "@remix-run/react";
import Header from "@/components/Header";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Blogs from "@/components/Blogs";
import Contact from "@/components/Contact";
import { getBlogs, getProjects } from "@/lib/markdown.server";

const BASE_URL = "https://albelfio.com";

export async function loader() {
  const [blogs, projects] = await Promise.all([getBlogs(), getProjects()]);
  return json({ blogs, projects });
}

export const meta: MetaFunction = () => {
  return [
    { title: "Alfredo Belfiori | Applied AI & Software Engineering" },
    { name: "description", content: "Alfredo Belfiori, CTO at Gotobeat. Selected work in applied AI, production software and enterprise integrations." },
    // Open Graph
    { property: "og:title", content: "Alfredo Belfiori | Applied AI & Software Engineering" },
    { property: "og:description", content: "Alfredo Belfiori, CTO at Gotobeat. Selected work in applied AI, production software and enterprise integrations." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: BASE_URL },
    // Twitter Card
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "Alfredo Belfiori | Applied AI & Software Engineering" },
    { name: "twitter:description", content: "Alfredo Belfiori, CTO at Gotobeat. Selected work in applied AI, production software and enterprise integrations." },
    // Canonical
    { tagName: "link", rel: "canonical", href: BASE_URL },
  ];
};

export default function Index() {
  const { blogs, projects } = useLoaderData<typeof loader>();
  return (
    <div className="">
      <Header className="mt-8" />
      <div className="m-auto w-[95%] sm:max-w-[1024px] py-8 px-4">
        <About />
        <section aria-labelledby="selected-work" className="my-8">
          <h2 id="selected-work" className="mb-4 text-2xl font-bold">
            Selected engineering work
          </h2>
          <ul className="space-y-4">
            <li>
              <a className="font-semibold underline" href="https://gotobeat.com/tech/selling-tickets-to-agents/">
                Agent checkout at Gotobeat
              </a>
              <p>How we built agent-facing ticketing and diagnosed a production failure and added a deployed smoke test.</p>
            </li>
            <li>
              <a className="font-semibold underline" href="https://gotobeat.com/tech/how-we-predict-venue-capacity/">
                Venue-capacity forecasting
              </a>
              <p>How we use Python, XGBoost and human review to reduce costly over-predictions.</p>
            </li>
            <li>
              <a className="font-semibold underline" href="https://gotobeat.com/tech/how-we-design-a-feature/">
                Designing software with AI-assisted review
              </a>
              <p>How we review product and system design before implementation.</p>
            </li>
          </ul>
        </section>
        <Blogs blogs={blogs} />
        <Projects projects={projects} />
        <Contact />
      </div>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
      </div>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1>Error</h1>
        <p>{error.message}</p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}

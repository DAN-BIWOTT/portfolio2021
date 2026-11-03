import { FeaturedProjectsTable } from "@/components/featured-projects-table";
import { FeaturedArticlesList } from "@/components/featured-articles-list";
import { currentTechStack } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      {/* Intro  */}
      <div className="pb-6 lg:pb-8">
        <h1 className="mb-4 mt-3 text-xl font-semibold sm:text-2xl lg:hidden">
          Home
        </h1>

        <p className="mb-4 leading-7 lg:mb-6">
          Hello, I'm Dan Kibiwott, a full-stack software developer and machine
          learning engineer based in Cambridge, United Kingdom. My recent work
          spans childcare workforce platforms, coaching software, finance tools,
          and Python research systems.
          <br />
          <br />I work across product interfaces, APIs, databases, payments, and
          deployment, with a particular interest in turning complex workflows
          into practical software.
        </p>
      </div>

      <section aria-labelledby="tech-stack-heading" className="pb-6 lg:pb-8">
        <h2
          id="tech-stack-heading"
          className="mb-4 text-xl font-semibold sm:text-2xl lg:mb-6"
        >
          Current Tech Stack
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {currentTechStack.map(({ area, technologies }) => (
            <div key={area} className="rounded-md border p-4">
              <h3 className="mb-2 font-medium">{area}</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {technologies.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured projects  */}
      <div className="pb-6 lg:pb-8">
        <h1 className="mb-4 text-xl font-semibold sm:text-2xl lg:mb-6">
          Featured Projects
        </h1>
        <FeaturedProjectsTable />
      </div>

      {/* Featured articles  */}
      <div className="pb-6 lg:pb-8">
        <h1 className="mb-4 text-xl font-semibold sm:text-2xl lg:mb-6">
          Featured Articles
        </h1>
        <FeaturedArticlesList />
      </div>
    </>
  );
}

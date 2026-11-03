import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table";

import { featuredProjects } from "@/lib/constants";
import Link from "next/link";

export const FeaturedProjectsTable = () => {
  return (
    <Table>
      <TableCaption>
        See more on the{" "}
        <Link href="/all-projects" className="text-link hover:underline">
          All Projects page
        </Link>{" "}
        <span className="hidden font-mono lg:inline">
          [Quick Shortcut - Press 5]
        </span>
      </TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-background">
          <TableHead className="pl-2 text-left lg:min-w-32">Name</TableHead>
          <TableHead className="pl-2 text-left">Description</TableHead>
          <TableHead className="pl-2 text-left sm:min-w-36">Links</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="group">
        {featuredProjects.map((project) => (
          <TableRow
            key={project.name}
            className="transition-opacity duration-300 sm:hover:bg-background sm:group-hover:opacity-40 sm:group-hover:hover:opacity-100"
          >
            <TableCell className="pl-2 text-left align-top">
              {project.name}
            </TableCell>
            <TableCell className="pl-2 text-left align-top">
              {project.description}
              {project.tags?.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-muted/70 px-2 py-0.5 text-xs font-medium text-muted-foreground ring-1 ring-border/70 transition hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="mr-1 text-primary/90">#{tag}</span>
                    </span>
                  ))}
                </div>
              )}
            </TableCell>

            <TableCell className="pl-2 text-left align-top">
              {project.websiteLink && (
                <>
                  <a
                    href={project.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:underline hover:underline-offset-4"
                  >
                    Website
                  </a>
                  {(project.articleLink || project.githubLink) && (
                    <span>, </span>
                  )}
                </>
              )}
              {project.articleLink && (
                <>
                  <a
                    href={project.articleLink}
                    className="text-link hover:underline hover:underline-offset-4"
                  >
                    Article
                  </a>
                  {project.githubLink && <span>, </span>}
                </>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link hover:underline hover:underline-offset-4"
                >
                  GitHub
                </a>
              )}
              {!project.websiteLink &&
                !project.articleLink &&
                !project.githubLink && (
                  <Link
                    href="/all-projects"
                    className="text-link hover:underline hover:underline-offset-4"
                  >
                    Details
                  </Link>
                )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

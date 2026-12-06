import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Directory } from "@/components/shared/directory";
import { siteConfig } from "@/lib/config";
import { getProjects } from "@/lib/content";
import { projectFilters, projectItems } from "@/lib/content/view-models";

export const metadata: Metadata = {
  title: "Showcase",
  description: "Projects and work built by student developers in the BSD community, with links to repositories, demos and documentation.",
  alternates: { canonical: "/showcase" },
};

export default function ShowcasePage() {
  const projects = getProjects();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Showcase"
        title="The work, not the profile"
        description="The showcase highlights projects and evidence of technical activity. It is not a social network: there are no follower counts, feeds or public member directory."
      />
      <Container className="py-12">
        <Directory
          items={projectItems(projects)}
          filters={projectFilters(projects)}
          searchLabel="Search projects"
          noun="projects"
          emptyTitle="No projects showcased yet"
          emptyBody={
            siteConfig.projectSubmissionUrl
              ? "Approved projects will appear here. If you have built something, you can submit it for consideration."
              : "Approved projects will appear here. A route for submitting work will be announced in a future release."
          }
          emptyAction={
            siteConfig.projectSubmissionUrl ? (
              <ButtonLink href={siteConfig.projectSubmissionUrl} target="_blank" rel="noopener noreferrer">
                Submit a project<span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            ) : undefined
          }
        />
      </Container>
    </PageShell>
  );
}

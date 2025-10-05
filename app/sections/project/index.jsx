import { Suspense } from "react";
import { HeadingDivider, Loader, Motion } from "components";
import { Projects } from "../../project/components/Projects";
import { customProjects } from "../../project/projectdata";

export function ProjectsSection() {
	const projects = customProjects;

	return (
		<section id="projects" className="section">
			<HeadingDivider title="Latest projects" />
			<div className="h-10 md:h-14" />
			<Motion>
				<div className="flex flex-col items-center gap-8 md:gap-14">
					<Suspense
						fallback={
							<div className="flex-center">
								<Loader />
							</div>
						}
					>
						<Projects projects={projects} />
					</Suspense>
				</div>
			</Motion>
		</section>
	);
}

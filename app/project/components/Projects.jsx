import { Motion } from "components/motion";
import { ProjectItem } from "../../sections";

export function Projects({ projects }) {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
			{projects
				?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
				?.map((project, index) => (
					<Motion key={project._id} delay={index * 0.25}>
						<ProjectItem project={project} />
					</Motion>
				))}
		</div>
	);
}

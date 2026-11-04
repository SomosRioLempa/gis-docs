import projectsJson from '../../projects.json';

export interface DocumentationProject {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  routeBasePath: string;
  docsPath: string;
  sidebarPath: string;
  version: string;
  date: string;
  status: string;
  theme: string;
  featured: boolean;
}

const projects: DocumentationProject[] = projectsJson;

export default projects;

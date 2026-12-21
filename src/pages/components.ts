import type { ComponentType } from "react";
import { HomePage } from "./HomePage";
import { ProjectsPage } from "./ProjectsPage";
import { ProjectPage } from "./ProjectPage";
import { StoryPage } from "./StoryPage";
import { VineyardPage } from "./VineyardPage";
import { VisitPage } from "./VisitPage";
import { ContactPage } from "./ContactPage";
export const components: Record<string, ComponentType> = {
  HomePage,
  ProjectsPage,
  ProjectPage,
  StoryPage,
  VineyardPage,
  VisitPage,
  ContactPage,
};

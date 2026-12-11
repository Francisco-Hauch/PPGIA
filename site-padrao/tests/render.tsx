import { render } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import LangLayout from "../src/routes/lang-layout";
import Home from "../src/routes/home";
import People from "../src/routes/people";
import Person from "../src/routes/person";
import Projects from "../src/routes/projects";
import Project from "../src/routes/project";
import Publications from "../src/routes/publications";
import Publication from "../src/routes/publication";
import Datasets from "../src/routes/datasets";
import Software from "../src/routes/software";
import Search from "../src/routes/search";
import NotFound from "../src/routes/not-found";

/** Renders the real route components at a URL, like the app does (minus prerender). */
export function renderAt(url: string) {
  const Stub = createRoutesStub([
    {
      path: "/:lang",
      Component: LangLayout,
      children: [
        { index: true, Component: Home },
        { path: "pesquisadores", Component: People },
        { path: "pesquisadores/:slug", Component: Person },
        { path: "projetos", Component: Projects },
        { path: "projetos/:slug", Component: Project },
        { path: "publicacoes", Component: Publications },
        { path: "publicacoes/:slug", Component: Publication },
        { path: "datasets", Component: Datasets },
        { path: "software", Component: Software },
        { path: "busca", Component: Search },
      ],
    },
    { path: "*", Component: NotFound },
  ]);
  return render(<Stub initialEntries={[url]} />);
}

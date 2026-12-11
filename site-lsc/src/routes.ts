import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/redirect.tsx"),
  route(":lang", "routes/lang-layout.tsx", [
    index("routes/home.tsx"),
    route("pesquisadores", "routes/people.tsx"),
    route("pesquisadores/:slug", "routes/person.tsx"),
    route("projetos", "routes/projects.tsx"),
    route("projetos/:slug", "routes/project.tsx"),
    route("publicacoes", "routes/publications.tsx"),
    route("publicacoes/:slug", "routes/publication.tsx"),
    route("datasets", "routes/datasets.tsx"),
    route("software", "routes/software.tsx"),
    route("busca", "routes/search.tsx"),
  ]),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;

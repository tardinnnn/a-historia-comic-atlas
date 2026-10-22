import { createFileRoute, redirect } from "@tanstack/react-router";

// O estudo do Capítulo 1 agora faz parte da leitura contínua da página inicial.
export const Route = createFileRoute("/capitulo-1")({
  beforeLoad: () => { throw redirect({ to: "/", hash: "cap-1" }); },
});

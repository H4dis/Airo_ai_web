import { createFileRoute } from "@tanstack/react-router";

import { ChatWorkspace } from "@/components/chat-workspace";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/chat")({
  head: () => createPageHead({
    title: "محیط گفتگو | آیرو AI",
    description: "محیط خصوصی گفتگو با آیرو AI.",
    path: "/chat",
    noindex: true,
  }),
  component: ChatWorkspace,
});

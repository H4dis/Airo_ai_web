<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Frontend architecture
- Use the shared Button and ActionLink controls in new UI; they preserve semantic theme tokens and consistent focus states.
- Use HorizontalRail for RTL service and chat suggestions; Embla handles touch dragging and bounded arrow navigation.
- Keep the organizational workspace inside the noindex dashboard with in-memory demo data only; account switching must not imply authentication or real access grants.
- Keep organizational member calculations and invitation validation in a browser-safe demo module; security and billing remain visibly disconnected integration slots.
- ServiceShowcase uses prepared input-to-output examples, not generated responses; public content stays server-renderable without a live AI service.

## Sitemap maintenance
- Maintain public/sitemap.xml as the explicit public indexable route list; exclude noindex routes and omit lastmod unless authoritative page-specific content timestamps exist.

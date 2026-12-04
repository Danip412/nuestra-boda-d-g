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

## Project rules
- Wedding content (names, date, venue, schedule, WhatsApp number) lives only in src/lib/wedding.ts — one place to edit.
- Envelope uses three user-supplied photos: reveal the gold photo over the blue with a radial mask from the seal, then show the opened-envelope photo only inside the flap V (under the lifting flap) plus a soft center patch, so nothing looks like a whole image laid over another; the seal is a child of the flap and counter-rotates about its top edge so it rides the flap tip as one piece (never animate opacity on the flap, which flattens preserve-3d; toggle its visibility and fade its children instead).
- Animate clipped gold-photo layers immediately after illumination: fade the original seal independently, lift the upper flap in perspective, and reveal the reference's raised seal and V-shaped light; keep the envelope mounted through the full-screen gold fade to reveal the existing cover without an abrupt cut.
- Mobile-only layout capped at max-w-[480px].
- The photo envelope must cover the whole mobile viewport: .pe-frame is sized to max(100vw, 100dvh * 704/1520), centered with left/top 50% + translate, images object-cover; the 480px cap applies only above 481px so the seal's percentage position keeps mapping to the photo.
- Sculpted botanical envelope ornaments use CSS SVG masks and token-based relief shadows; animate the same masks for the light sweep to keep dark and illuminated petals aligned.
- The envelope opening light must stay edgeless: no hard-edged clip-path shapes in the center; the interior glow and the full-screen flash are radial gradients, and the flash expands with background-size so no square or polygon outline appears.

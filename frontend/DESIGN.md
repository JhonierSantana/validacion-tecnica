# DESIGN.md

Market: a neighborhood market stall, online. Plain, warm, easy to scan. Colombian and colloquial in the words, not in loud colors or flag motifs.

## Color (source: `src/styles/theme/index.ts`)

| Role              | Token                | Value     | Use                                    |
| ----------------- | -------------------- | --------- | -------------------------------------- |
| Coffee-farm green | `primary`            | `#1e5b45` | Header, main actions, selection        |
| Panela yellow     | `secondary`          | `#f0b54a` | Price tag and "Publicar producto" only |
| Coffee ink        | `text.primary`       | `#2b211a` | Text                                   |
| Soft ink          | `text.secondary`     | `#5e554c` | Secondary text                         |
| Page              | `background.default` | `#f6f7f2` | Page background                        |

## Type

Figtree for everything. Fixed rem scale: 2rem / 1.25rem / 1rem.

## Signature

The price sits on a cardboard tag with an eyelet and a soft shadow (`PriceTag`), hanging over the photo's lower edge. The category is a white pill on the photo. It is the only decorative shape; keep the rest quiet.

## Voice

"Usted", short and direct: "¿Qué estás buscando?", "Publique su producto". Errors say what to fix.

## Floor

Touch targets 44 px or more, visible focus, text contrast 4.5:1 or more, every state covered (loading, empty, error).

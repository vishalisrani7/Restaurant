---
name: "THE AMBER ROOM — Boutique Hospitality System"
description: "A warm, appetizing, editorial hospitality design system for THE AMBER ROOM, pairing Warm Ivory and Pure White with Deep Teal, Coral, Golden Amber, and Dark Espresso."
---

## Overview

THE AMBER ROOM design system translates the tactile warmth of an independent boutique café into a refined digital hospitality experience. Built on the NEVER PLAIN platform—which remains discreetly in the background—every surface foregrounds the café's own identity, photography, and atmosphere.

The visual language blends **Warm Ivory Minimalism** with **Botanical & Sunlit Craft**: generous Warm Ivory (`#FFF8F0`) breathing room, Pure White (`#FFFFFF`) elevated cards with Warm Sand (`#EAE1D7`) borders, Deep Teal (`#174A45`) primary brand actions, Coral (`#E76F51`) appetizing accents, Golden Amber (`#F2C078`) seasonal highlights, and Dark Espresso (`#302E2B`) typography. Every customer, staff, and owner screen maintains a consistent, welcoming light theme.

## Colors

| Token | Hex | Role |
|---|---|---|
| `warm-ivory` / `light-surface` | `#FFF8F0` | Main canvas across all screens |
| `pure-white` / `light-surface-container-low` | `#FFFFFF` | Cards, containers, input surfaces |
| `pale-mint` / `light-surface-container` | `#E8F0EA` | Secondary backgrounds, active/success tints |
| `warm-sand` / `light-outline-variant` | `#EAE1D7` | Subtle borders, dividers |
| `deep-teal` / `light-primary` | `#174A45` | Primary CTAs, active tabs, prices, selection states |
| `dark-teal` | `#103B37` | Hover/active state for primary actions |
| `coral` / `light-secondary` | `#E76F51` | Add to Cart buttons, highlights, promo badges |
| `golden-amber` / `light-secondary-container` | `#F2C078` | Seasonal highlights, reward badges, limited labels |
| `dark-espresso` / `light-on-surface` | `#302E2B` | Primary typography |
| `light-on-surface-variant` | `#666059` | Secondary copy and descriptions |
| `warm-grey` / `light-outline` | `#817A73` | Muted labels and subtle metadata |
| `success` | `#174A45` | Success/open status |
| `warning` | `#B45309` | Caution/pending status |
| `error` | `#BA1A1A` | Error/destructive/86'd states |

## Typography

- **Display & Headings:** `Gelasio` (serif, warm transitional editorial character)
- **Body, Navigation, Labels:** `Lato` (clean, open-aperture legibility)
- **Operational Metadata, Prices, Tables:** `Red Hat Mono` (`tabular-nums`)
- **Icons:** `Material Symbols Outlined`

| Token | Font | Size / Line Height | Weight | Tracking |
|---|---|---|---|---|
| `display-lg` | Gelasio | 44px / 48px | 500 | -0.5px |
| `display-lg-mobile` | Gelasio | 32px / 36px | 500 | -0.25px |
| `headline-lg` | Gelasio | 34px / 40px | 500 | -0.25px |
| `headline-lg-mobile` | Gelasio | 26px / 32px | 500 | -0.2px |
| `headline-md` | Gelasio | 22px / 28px | 500 | 0px |
| `title-lg` | Lato | 18px / 24px | 700 | 0px |
| `title-md` | Lato | 16px / 22px | 700 | 0.1px |
| `body-lg` | Lato | 16px / 24px | 400 | 0.1px |
| `body-md` | Lato | 14px / 21px | 400 | 0.15px |
| `label-lg` | Lato | 14px / 20px | 700 | 0.4px |
| `label-sm` | Lato | 11px / 16px | 700 | 1.2px |
| `mono-md` | Red Hat Mono | 12px / 16px | 500 | 0.8px |

## Layout & Spacing

- Base unit: `4px` / `8px`
- `gutter-xs`: `4px`, `gutter-sm`: `8px`, `gutter-md`: `16px`, `gutter-lg`: `24px`, `gutter-xl`: `32px`
- `section`: `48px`, `page-margin`: `24px`
- Guest mobile-first views: `max-w-md mx-auto` centered on Warm Ivory canvas with responsive padding.
- Staff & Owner desktop views: full-width responsive sidebar/topbar shell with `max-w-[1280px]` or fluid workspace grids and `24px` gutters.

## Elevation, Shapes & Motion

- Borders: `1px solid #EAE1D7` (`warm-sand`) on Pure White (`#FFFFFF`) cards with subtle `shadow-sm`.
- Corner radii: `DEFAULT` `4px`, `md` `8px`, `lg` `12px`, `full` `9999px` (badges/dots only).
- Avoid `backdrop-blur` glassmorphism and heavy drop shadows.
- Motion: `state-change` `120ms ease-out`, `surface-enter` `280ms cubic-bezier(0.2, 0, 0, 1)`, `surface-exit` `180ms cubic-bezier(0.3, 0, 1, 1)`.

## Assets (Extracted Original Stitch Photography)

| Asset Path | Description / Usage |
|---|---|
| `/assets/01_guest_welcome_1_69d25d4ad0.jpg` | Café hero interior / atmosphere (Welcome, Brand Studio) |
| `/assets/01_guest_welcome_2_d24009510b.jpg` | Welcome secondary café vignette |
| `/assets/02_guest_menu_1_5281de3795.jpg` | Truffle Mushroom Tartine (Menu, Food Details, Menu Config) |
| `/assets/02_guest_menu_2_36dd2cedfc.jpg` | Yirgacheffe V60 Pour Over (Menu, Menu Config) |
| `/assets/02_guest_menu_3_933d4d04c1.jpg` | Uji Matcha Oat Latte (Menu, Menu Config) |
| `/assets/02_guest_menu_4_e9f0a179a4.jpg` | Burrata & Fig Flatbread (Menu, Menu Config) |
| `/assets/02_guest_menu_5_5c18d54297.jpg` | Patisserie item (Cardamom Kouign-Amann / Almond Croissant) |

## Complete Route Map (All 24 Stitch Screens)

### Guest / Customer Portal (Mobile-First Web App)
1. `/` or `/welcome` → Welcome (`01_guest_welcome`)
2. `/menu` → Menu (`02_guest_menu`)
3. `/dish/:id` → Food Details (`03_guest_food_details`)
4. `/cart` → Cart (`04_guest_cart`)
5. `/orders` → Order Tracking (`05_guest_order_tracking`)
6. `/wifi` → Guest Wi-Fi (`06_guest_wifi`)
7. `/play` → Play Together (`07_guest_play_together`)
8. `/play/imposter` → Espresso Imposter Room (`08_guest_imposter_room`)
9. `/bill` → Bill & Split (`09_guest_bill_split`)
10. `/feedback` → Feedback & Rewards (`10_guest_feedback`)
11. `/rewards` → Amber Rewards Wallet (`11_guest_rewards_wallet`)

### Staff Operations Portal (Desktop Dashboard)
12. `/staff/login` → Staff Shift PIN Login (`12_staff_pin_login`)
13. `/staff/pos` → Staff POS & Orders (`13_staff_pos_orders`)
14. `/staff/kds` → Kitchen Display (`14_staff_kds`)
15. `/staff/tables` → Table Management (`15_staff_tables`)
16. `/staff/inventory` → Inventory & Availability (`16_staff_inventory`)
17. `/staff/billing` → POS Billing & Receipts (`17_staff_billing`)
18. `/staff/qr-cards` → Table QR Tent Cards (`18_staff_qr_cards`)

### Owner / Admin Portal (Desktop Dashboard)
19. `/owner/analytics` → Owner Analytics (`19_owner_analytics`)
20. `/owner/brand` → Brand Studio (`20_owner_brand_studio`)
21. `/owner/menu` → Menu Configuration (`21_owner_menu_config`)
22. `/owner/experience` → Wi-Fi, Gaming & Rewards (`22_owner_wifi_gaming_rewards`)
23. `/owner/staff` → Staff & Roles (`23_owner_staff_roles`)
24. `/owner/branches` → Multi-Branch Overview (`24_owner_multi_branch`)

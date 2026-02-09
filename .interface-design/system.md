# DriveWithGuide Design System

## Direction
Trustworthy adventure. Professional enough to stake your safety on, warm enough to feel like local hospitality.

## Signature
Permit-style verification badges — not generic checkmarks. Travel journal aesthetic for provider cards.

## Tokens

### Colors
```
--teal-50: #f0fdfa
--teal-100: #ccfbf1
--teal-200: #99f6e4
--teal-300: #5eead4
--teal-400: #2dd4bf
--teal-500: #14b8a6  (primary action)
--teal-600: #0d9488
--teal-700: #0f766e
--teal-800: #115e59
--teal-900: #134e4a

--navy-50: #f8fafc
--navy-100: #f1f5f9
--navy-200: #e2e8f0
--navy-300: #cbd5e1
--navy-400: #94a3b8
--navy-500: #64748b
--navy-600: #475569
--navy-700: #334155
--navy-800: #1e293b
--navy-900: #0f172a  (secondary/structure)
--navy-950: #020617

--success: #22c55e
--warning: #f59e0b
--destructive: #ef4444

--surface: #ffffff
--surface-raised: #f8fafc
--surface-overlay: #ffffff
--ink: #0f172a
--ink-muted: #64748b
--ink-faint: #94a3b8
--border: #e2e8f0
--border-subtle: #f1f5f9
```

### Spacing
Base unit: 4px
Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### Depth
Strategy: Subtle shadows (approachable, not cold)
```
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
```

### Border Radius
```
--radius-sm: 4px
--radius: 8px
--radius-md: 12px
--radius-lg: 16px
--radius-full: 9999px
```

### Typography
Font: Geist Sans (already configured)
Mono: Geist Mono

Hierarchy:
- Display: 36px/40px, -0.02em, 700
- H1: 30px/36px, -0.02em, 600
- H2: 24px/32px, -0.01em, 600
- H3: 20px/28px, 600
- H4: 16px/24px, 600
- Body: 14px/20px, 400
- Small: 12px/16px, 400
- Tiny: 11px/14px, 500 (labels, badges)

## Patterns

### Provider Card
- Subtle shadow on hover (journal entry feel)
- Verification badge as stamp/permit style
- Rating with warm accent
- Vehicle type as subtle tag

### Verification Badge
- Rounded rectangle with subtle border
- Checkmark + "Verified" text
- Teal background at 10% opacity, teal text
- Feels like an official stamp, not a generic icon

### Navigation
- Clean header with logo left, auth right
- Route-style breadcrumbs for journey context
- Dashboard sidebars feel like trip waypoints

### Buttons
- Primary: Teal-500 bg, white text
- Secondary: Navy-100 bg, navy-900 text
- Ghost: Transparent, navy-600 text
- Destructive: Red-500 bg, white text
- All: 8px radius, 40px height default

### Form Inputs
- 8px radius
- Navy-200 border, teal-500 focus ring
- 40px height
- 12px horizontal padding

### Cards
- White background
- Subtle border (navy-200)
- 12px radius
- Shadow on hover for interactive cards

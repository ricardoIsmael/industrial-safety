# UX/UI Design Specification - SafeIndustrial

## Table of Contents
1. [Project Overview](#project-overview)
2. [Design System](#design-system)
3. [Typography](#typography)
4. [Color Palette](#color-palette)
5. [Spacing & Layout](#spacing--layout)
6. [Component Library](#component-library)
7. [User Flows](#user-flows)
8. [Wireframes](#wireframes)
9. [Responsive Breakpoints](#responsive-breakpoints)
10. [Accessibility Guidelines](#accessibility-guidelines)
11. [Interaction Patterns](#interaction-patterns)
12. [Error States](#error-states)

---

## 1. Project Overview

### Product Name
**SafeIndustrial** - Plataforma de Capacitaciones y Certificaciones en Seguridad Industrial

### Product Description
A web-based learning management system (LMS) focused on industrial safety training courses and certification management.

### Target Users
- Industrial workers requiring safety certifications
- Safety managers overseeing team training
- Companies complying with OSHA/ISO 45001 regulations

### Key Objectives
- Enroll in safety training courses
- Complete video-based learning modules sequentially
- Pass final examinations with 70% minimum score
- Obtain and verify digital certificates

---

## 2. Design System

### Design Philosophy
**Clean, Professional, Safety-Focused**

The design emphasizes clarity, trust, and ease of navigation. Industrial users need quick access to course content without distractions.

### Visual Language
- **Card-based layout** for modular content
- **Sidebar navigation** for dashboard pages
- **Progressive disclosure** - show only what's needed at each step
- **Color-coded status indicators** (locked, in-progress, completed)

---

## 3. Typography

### Font Family
```
Primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
Fallback: System default sans-serif
```

### Type Scale
| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| H1 | 2.5rem (40px) | 700 (Bold) | 1.2 | Section titles (landing page) |
| H2 | 2rem (32px) | 700 (Bold) | 1.3 | Page headings |
| H3 | 1.75rem (28px) | 700 (Bold) | 1.3 | Sub-sections |
| H4 | 1.5rem (24px) | 600 (SemiBold) | 1.4 | Card titles |
| H5 | 1.25rem (20px) | 600 (SemiBold) | 1.5 | Module titles |
| H6 | 1rem (16px) | 600 (SemiBold) | 1.5 | Small headings |
| Body Large | 1.125rem (18px) | 400 (Regular) | 1.6 | Hero text, leads |
| Body | 1rem (16px) | 400 (Regular) | 1.6 | Main content |
| Body Small | 0.875rem (14px) | 400 (Regular) | 1.5 | Meta info, captions |
| Caption | 0.75rem (12px) | 400 (Regular) | 1.4 | Labels, hints |

---

## 4. Color Palette

### Primary Colors
| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary Blue | `#0d6efd` | rgb(13, 110, 253) | Buttons, links, active states, CTAs |
| Primary Dark | `#0b5ed7` | rgb(11, 94, 215) | Hover states for primary |
| Primary Light | `#e0e7ff` | rgb(224, 231, 255) | Active backgrounds, highlights |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Success Green | `#198754` | Completed status, pass results, confirmations |
| Warning Yellow | `#ffc107` | In-progress, alerts, intermediate level |
| Danger Red | `#dc3545` | Errors, fail results, danger level courses |
| Info Cyan | `#0dcaf0` | Available items, info messages |

### Neutral Colors
| Name | Hex | Usage |
|------|-----|-------|
| Dark | `#212529` | Text, navbar background |
| Secondary | `#6c757d` | Muted text, secondary labels |
| Light | `#f8f9fa` | Page backgrounds, card backgrounds |
| Border | `#dee2e6` | Borders, dividers |

### Sidebar & Dashboard
| Name | Hex | Usage |
|------|-----|-------|
| Sidebar BG | `#1e293b` | Sidebar background |
| Content BG | `#f1f5f9` | Main content area background |

### Gradients
```css
/* Hero Banner */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* Certificate Header */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)

/* User Avatar */
linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

---

## 5. Spacing & Layout

### Spacing Scale (8px Grid)
| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight spacing, icon gaps |
| `sm` | 8px | Small gaps, padding |
| `md` | 16px | Standard padding, margins |
| `lg` | 24px | Section spacing |
| `xl` | 32px | Large section gaps |
| `2xl` | 48px | Page-level spacing |

### Border Radius
| Element | Radius |
|---------|--------|
| Buttons | 8px |
| Cards | 15px |
| Inputs | 8px |
| Badges | 20px (pill) |
| Avatar | 50% (circle) |
| Module Numbers | 10px |

### Shadows
```css
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.08);    /* Cards on light BG */
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);     /* Navbar, raised cards */
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.15);  /* Modals, hover states */
```

### Grid System
- **Framework**: Bootstrap 5 (12-column grid)
- **Container Max Widths**:
  - `sm`: 540px
  - `md`: 720px
  - `lg`: 960px
  - `xl`: 1140px

### Layout Structure (Dashboard Pages)
```
┌────────────────────────────────────────────────────┐
│                    Viewport                         │
│  ┌──────────┬─────────────────────────────────────┐ │
│  │          │         Top Navbar                  │ │
│  │          ├─────────────────────────────────────┤ │
│  │ Sidebar  │                                     │ │
│  │  (260px) │         Content Wrapper             │ │
│  │          │         (padding: 2rem)             │ │
│  │          │                                     │ │
│  │          │                                     │ │
│  │          │                                     │ │
│  └──────────┴─────────────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

---

## 6. Component Library

### Buttons

#### Primary Button
```
Background: #0d6efd
Text: White (#ffffff)
Padding: 0.6rem 1.5rem
Border-radius: 8px
Hover: Transform translateY(-2px), darker background
Shadow: 0 4px 15px rgba(13, 110, 253, 0.3)
```

#### Outline Button
```
Background: Transparent
Border: 2px solid primary
Text: Primary color
Hover: Fill with primary, text white
```

#### Button Sizes
| Size | Padding | Font Size |
|------|---------|-----------|
| Sm | 0.4rem 1rem | 0.875rem |
| Md (default) | 0.6rem 1.5rem | 1rem |
| Lg | 0.8rem 2rem | 1.125rem |

### Cards

#### Standard Card
```
Background: White
Border-radius: 15px
Shadow: 0 2px 4px rgba(0,0,0,0.08)
Padding: 1.5rem
Hover: translateY(-5px), larger shadow
```

#### Course Card
```
Header: Colored bg with icon (2rem padding)
Body: 1.5rem padding
Footer: Transparent bg, top border
Transition: 0.3s ease all
```

### Badges

#### Status Badges
| Status | Color | Icon |
|--------|-------|------|
| Activo | Green (#198754) | fa-check-circle |
| Bloqueado | Gray (#6c757d) | fa-lock |
| Disponible | Blue (#0d6efd) | fa-unlock |
| En Progreso | Yellow (#ffc107) | fa-play-circle |
| Completado | Green (#198754) | fa-check-circle |

### Form Inputs

#### Text Input / Select
```
Border: 2px solid #dee2e6
Border-radius: 8px
Padding: 0.75rem 1rem
Focus: Border color primary, box-shadow rgba(13,110,253,0.25)
Height: Auto (min 44px for touch targets)
```

#### Validation States
```
Valid: Green border (#198754)
Invalid: Red border (#dc3545) + error message below
```

### Navigation

#### Sidebar (Dashboard)
```
Width: 260px fixed
Background: #1e293b
Items: 0.875rem padding, gap 0.25rem
Active: Left border 4px primary, white text
Hover: White overlay 10% opacity
Logo: 1.5rem padding, yellow icon
```

#### Top Navbar
```
Height: Auto (padding 1rem 2rem)
Background: White
Shadow: 0 2px 4px rgba(0,0,0,0.08)
Position: Sticky top
```

### Modal
```
Border-radius: 15px
Header: Bottom border #eee
Footer: Top border #eee
Backdrop: Semi-transparent black
Max-width: 500px (default), 800px (lg)
```

### Progress Bar
```
Height: 25px
Background: #e9ecef
Bar: #198754 (success)
Border-radius: 8px
Text: White, centered, percentage
```

### Stat Card
```
Display: Flex row
Icon: 60x60px, rounded 12px, colored bg
Info: Flex column
Hover: translateY(-5px), shadow
```

### Module Item (Dashboard List)
```
Display: Flex row
Number: 50x50px, rounded 10px
Info: Flex-grow 1
Status: Badge right-aligned
Hover: translateX(5px), light bg change
```

### Module Sidebar Item (Course Page)
```
Display: Flex row
Number: 40x40px, rounded 8px
Info: Flex-grow 1
Status: Icon right-aligned
Active: Light blue bg, left border primary
Locked: Opacity 0.5, cursor not-allowed
```

---

## 7. User Flows

### Flow 1: Course Registration → Dashboard
```
[Homepage] → Click "Inscribirse" on course
          → Scroll to Registration Form
          → Fill form (name, email, phone, course)
          → Submit
          → Success modal with registration code
          → Click "Ir al Dashboard"
          → [Dashboard] - View course purchase info
```

### Flow 2: Complete Course Modules
```
[Dashboard] → Click "Continuar Curso"
           → [Course Page] - Module 1 unlocked
           → Watch video
           → Click "Marcar como Completado"
           → Module 2 unlocks automatically
           → Repeat for all 5 modules
           → Exam becomes available
```

### Flow 3: Take Exam → Get Certificate
```
[Course Page] → Complete all modules
             → Navigate to "Examen Final"
             → [Exam Page] - Click "Iniciar Examen"
             → Answer 10 questions (timer starts)
             → Click "Entregar Examen"
             → Score ≥ 70%? → YES → Certificate generated
                              → NO → Option to retake
             → [Results Page] - View score
             → Click "Ver Certificado"
             → [Certifications Page] - View/download certificate
```

### Flow 4: Verify Certificate
```
[Certifications Page] → Enter certificate code
                     → Click "Verificar"
                     → Valid? → Show certificate details
                               → Invalid? → Show error message
```

---

## 8. Wireframes

### Homepage (index.html)
```
┌──────────────────────────────────────────────────────┐
│  [Navbar] SafeIndustrial | Inicio | Cursos | ...     │
├──────────────────────────────────────────────────────┤
│                                                      │
│              HERO SECTION (100vh)                    │
│        Background: Industrial image + overlay        │
│                                                      │
│              Seguridad Industrial                    │
│     Capacitaciones profesionales y certificaciones   │
│                                                      │
│        [Ver Cursos]          [Registrarse]           │
│                                                      │
├──────────────────────────────────────────────────────┤
│  [Stats] 5000 Capacitados | 3500 Certificados | ...  │
├──────────────────────────────────────────────────────┤
│                                                      │
│  CAPACITACIONES                                      │
│  [Todos] [Básico] [Intermedio] [Avanzado]            │
│                                                      │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐             │
│  │ Course  │  │ Course  │  │ Course  │             │
│  │  Card 1 │  │  Card 2 │  │  Card 3 │             │
│  └─────────┘  └─────────┘  └─────────┘             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐             │
│  │ Course  │  │ Course  │  │ Course  │             │
│  │  Card 4 │  │  Card 5 │  │  Card 6 │             │
│  └─────────┘  └─────────┘  └─────────┘             │
│                                                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│  CERTIFICADOS                                        │
│  ┌─────────────────┐  ┌─────────────────┐          │
│  │ Certificado     │  │ Carné           │          │
│  │ Digital         │  │ Profesional     │          │
│  └─────────────────┘  └─────────────────┘          │
│                                                      │
│  [Verificar Certificado Input]    [Verificar]        │
│                                                      │
├──────────────────────────────────────────────────────┤
│  REGISTRO FORM                                       │
│  [Name] [Email] [Phone] [Company]                    │
│  [Course Select] [Date] [Comments]                   │
│  [ ] Acepto términos                                 │
│                    [Enviar Registro]                 │
├──────────────────────────────────────────────────────┤
│  CONTACTO: Phone | Email | Address                   │
├──────────────────────────────────────────────────────┤
│  [Footer] SafeIndustrial © 2026 | Social Icons       │
└──────────────────────────────────────────────────────┘
```

### Dashboard (dashboard.html)
```
┌──────────┬───────────────────────────────────────────┐
│ Sidebar  │  [Top Navbar] Dashboard     [🔔] [Date]  │
│          ├───────────────────────────────────────────┤
│ [Logo]   │                                           │
│          │  ┌─────────────────────────────────────┐ │
│ [Avatar] │  │  Welcome Banner (purple gradient)   │ │
│  Name    │  │  ¡Bienvenido, Juan!                 │ │
│          │  │  Continúa tu formación...           │ │
│          │  └─────────────────────────────────────┘ │
│ ──────── │                                           │
│ [🏠] Mis │  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐      │
│  Cursos  │  │  1  │ │  0  │ │ 16h │ │  0  │      │
│          │  │Cursos│ │Comp.│ │Pend.│ │Cert.│      │
│ [▶] Mód- │  └─────┘ └─────┘ └─────┘ └─────┘      │
│  ulos    │                                           │
│          │  ┌───────────────────────────────────┐  │
│ [📋] Ex- │  │ INFORMACIÓN DE TU COMPRA          │  │
│  amen    │  │  ┌────┐                           │  │
│          │  │  │ 🧯 │ Prevención y Combate      │  │
│ [🏆] Cer-│  │  └────┘ Activo                    │  │
│  tific.  │  │         Fecha: 13/04/2026         │  │
│          │  │         Monto: $150 USD           │  │
│ [❓] Sop-│  │  [Progress Bar: 0%]               │  │
│  orte    │  │  [Continuar Curso]                │  │
│          │  └───────────────────────────────────┘  │
│ ──────── │                                           │
│ [Logout] │  MÓDULOS DEL CURSO                       │
│          │  1  Intro...           [Bloqueado]       │
│          │  2  Tipos de Fuego     [Bloqueado]       │
│          │  3  Equipos Prot.      [Bloqueado]       │
│          │  4  Evacuación         [Bloqueado]       │
│          │  5  Prácticas          [Bloqueado]       │
│          │  6  Examen Final       [Bloqueado]       │
│          │                     [Ver todos →]        │
│          │                                           │
│          │  ┌──────────────┐ ┌──────────────┐      │
│          │  │ Comenzar     │ │ Ver          │      │
│          │  │ Curso [→]    │ │ Certificados │      │
│          │  └──────────────┘ └──────────────┘      │
└──────────┴───────────────────────────────────────────┘
```

### Course Page (curso.html)
```
┌──────────┬───────────────────────────────────────────┐
│ Sidebar  │  [Top] Módulos del Curso    [← Volver]   │
│          ├───────────────────────────────────────────┤
│ (active) │                                           │
│ ▶ Módulos│  ┌─────────────────────┐ ┌───────────┐  │
│          │  │                     │ │ CONTENTS  │  │
│          │  │   VIDEO PLAYER      │ │           │  │
│          │  │   (or placeholder)  │ │ 1 Intro   │  │
│          │  │                     │ │  ▶ Active │  │
│          │  │   [Play Icon]       │ │           │  │
│          │  │                     │ │ 2 Tipos   │  │
│          │  └─────────────────────┘ │  🔒 Lock  │  │
│          │                          │           │  │
│          │  Módulo 1: Intro...      │ │ 3 Equipos│  │
│          │  ⏱ 2 horas               │ │  🔒 Lock │  │
│          │  [Marcar Completado]     │ │           │  │
│          │                          │ │ 4 Evac.  │  │
│          │  Description text...     │ │  🔒 Lock │  │
│          │                          │ │           │  │
│          │  ┌────────────────────┐  │ │ 5 Práct. │  │
│          │  │ MATERIALS          │  │ │  🔒 Lock │  │
│          │  │ 📄 Guía PDF [⬇]    │  │ └───────────┘  │
│          │  │ 📊 Present. [⬇]    │  │                │
│          │  │ 📝 Material [⬇]    │  │                │
│          │  └────────────────────┘  │                │
│          │                                           │
│          │  [← Anterior]       [Siguiente →]        │
└──────────┴───────────────────────────────────────────┘
```

### Exam Page (examen.html)
```
┌──────────┬───────────────────────────────────────────┐
│ Sidebar  │  [Top] Examen Final           [⏱ 1:30:00]│
│          ├───────────────────────────────────────────┤
│          │                                           │
│          │  INSTRUCCIONES DEL EXAMEN                 │
│          │  ✓ 10 preguntas opción múltiple           │
│          │  ✓ 1 hora 30 minutos                      │
│          │  ✓ Necesitas 70% para aprobar            │
│          │  ⚠ Temporizador no se detiene             │
│          │                        [Iniciar Examen]   │
│          │                                           │
│          │  ┌─────────────────────┐ ┌───────────┐  │
│          │  │ PREGUNTA 1 de 10    │ │ NAVIGATOR │  │
│          │  │ ¿Cuál es la primera │ │           │  │
│          │  │ acción al descubrir │ │ 1  2  3  4│  │
│          │  │ un incendio?        │ │ 5  6  7  8│  │
│          │  │                     │ │ 9  10     │  │
│          │  │ ○ Intentar apagar   │ │           │  │
│          │  │ ● Dar la alarma     │ │ Progreso  │  │
│          │  │ ○ Buscar extintores │ │ 3/10      │  │
│          │  │ ○ Llamar bomberos   │ │           │  │
│          │  │                     │ │           │  │
│          │  └─────────────────────┘ └───────────┘  │
│          │                                           │
│          │  PREGUNTA 2 de 10 ...                     │
│          │  ...                                      │
│          │                                           │
│          │  ┌─────────────────────────────────────┐ │
│          │  │ ¿Revisaste todas tus respuestas?    │ │
│          │  │          [Entregar Examen]          │ │
│          │  └─────────────────────────────────────┘ │
└──────────┴───────────────────────────────────────────┘
```

### Certifications Page (certificaciones.html)
```
┌──────────┬───────────────────────────────────────────┐
│ Sidebar  │  [Top] Mis Certificaciones   [← Volver]  │
│          ├───────────────────────────────────────────┤
│          │                                           │
│          │  ┌─────┐ ┌─────┐ ┌─────┐               │
│          │  │  0  │ │  0  │ │  0% │               │
│          │  │Cert │ │Horas│ │Prom │               │
│          │  └─────┘ └─────┘ └─────┘               │
│          │                                           │
│          │  MIS CERTIFICADOS       [⬇ Descargar]    │
│          │                                           │
│          │  ┌─────────────────────────────────────┐ │
│          │  │         (if empty)                  │ │
│          │  │       🏆                            │ │
│          │  │  Aún no tienes certificados         │ │
│          │  │  Completa un curso y aprueba        │ │
│          │  │                                     │ │
│          │  │  [Ir al Dashboard] [Continuar Curso]│ │
│          │  └─────────────────────────────────────┘ │
│          │                                           │
│          │  ┌──────────────────┐ ┌────────────────┐ │
│          │  │ CERTIFICADO      │ │ CERTIFICADO    │ │
│          │  │ Prevención...    │ │ Otro Curso...  │ │
│          │  │ ✓ Verificado     │ │ ✓ Verificado   │ │
│          │  │ Student: Juan    │ │ Student: Juan  │ │
│          │  │ Score: 90%       │ │ Score: 85%     │ │
│          │  │ [👁 Ver] [⬇ PDF] │ │ [👁 Ver] [⬇]   │ │
│          │  └──────────────────┘ └────────────────┘ │
│          │                                           │
│          │  ┌─────────────────────────────────────┐ │
│          │  │ VERIFICAR CERTIFICADO               │ │
│          │  │ [Enter code: CERT-2026-XXXXX]       │ │
│          │  │                      [Verificar]    │ │
│          │  └─────────────────────────────────────┘ │
└──────────┴───────────────────────────────────────────┘
```

---

## 9. Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| `xs` | < 576px | Mobile: Single column, sidebar collapsed, hamburger menu |
| `sm` | ≥ 576px | Small tablets: 2-column grids for cards |
| `md` | ≥ 768px | Tablets: Sidebar visible, 3-column stat cards |
| `lg` | ≥ 992px | Desktop: 3-column course cards, sidebar list view |
| `xl` | ≥ 1200px | Large screens: Max-width containers, larger spacing |

### Mobile Adjustments
- Sidebar: Slide-out overlay (hidden by default, toggle with hamburger)
- Hero: Reduced font sizes, stacked buttons
- Course cards: Single column
- Exam navigator: Compact grid (5 columns maintained)
- Certificate preview: Reduced padding, stacked footer

---

## 10. Accessibility Guidelines

### WCAG 2.1 Compliance Targets

#### Color Contrast
- Normal text: Minimum 4.5:1 ratio
- Large text: Minimum 3:1 ratio
- UI components: Minimum 3:1 ratio

#### Keyboard Navigation
- All interactive elements must be reachable via Tab
- Visible focus indicators (2px outline)
- Skip to content link
- Logical tab order

#### Screen Reader Support
- Semantic HTML5 elements (`nav`, `main`, `section`, `article`)
- ARIA labels on icons and buttons
- Alt text on images
- Form labels associated with inputs
- Live regions for dynamic content

#### Touch Targets
- Minimum 44x44px for all clickable elements
- Adequate spacing between targets (8px minimum)

---

## 11. Interaction Patterns

### Hover Effects
| Element | Effect |
|---------|--------|
| Cards | `translateY(-5px)` + shadow increase |
| Buttons | `translateY(-2px)` + darker bg |
| Links | Underline appears from center |
| Module items | `translateX(5px)` + bg change |
| Nav items | White overlay 10% |

### Transitions
- Standard: `all 0.3s ease`
- Fast: `all 0.15s ease` (micro-interactions)
- Slow: `all 0.5s ease` (page load fade)

### Animations
| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| FadeInUp | Scroll into view | 0.6s | ease forwards |
| Counter | Stats section visible | 2s | linear |
| Pulse | Timer warning (<5min) | 1s infinite | ease |
| Scale | Stat card hover | 0.3s | ease |

### Loading States
- Page load: Fade-in body (0.5s)
- Form submit: Button disabled + spinner icon
- Video: Placeholder with play icon before load

---

## 12. Error States

### Form Validation
```
Empty required field:
  - Red border
  - Error message below: "Este campo es obligatorio"

Invalid email:
  - Red border
  - Error message: "Ingresa un correo válido"

Unselected course:
  - Red border on select
  - Error message: "Selecciona una capacitación"
```

### Exam Errors
```
Exam not available (modules not complete):
  - Lock icon (large, centered)
  - "Examen No Disponible"
  - "Debes completar todos los módulos..."
  - CTA: [Ir a los Módulos del Curso]

Time expired:
  - Auto-submit exam
  - Alert: "¡El tiempo ha terminado!"
  - Show results
```

### Certificate Errors
```
Invalid verification code:
  - Red alert box
  - "Certificado no Encontrado"
  - "El código ingresado no corresponde..."

No certificates:
  - Trophy icon (muted)
  - "Aún no tienes certificados"
  - CTAs to dashboard/course
```

### Network/Storage Errors
```
localStorage not supported:
  - Fallback: Session-based data
  - Warning banner: "Datos se perderán al cerrar navegador"

Data load failure:
  - Spinner → Error icon
  - "No se pudo cargar la información"
  - Retry button
```

---

## Appendix: File Structure

```
Prueba/
├── index.html              # Landing page
├── styles.css              # Landing page styles
├── script.js               # Landing page JS
├── dashboard.html          # Student dashboard
├── dashboard.css           # Dashboard styles
├── dashboard.js            # Dashboard logic
├── curso.html              # Course modules page
├── curso.css               # Course page styles
├── curso.js                # Course module logic
├── examen.html             # Exam page
├── examen.css              # Exam styles
├── examen.js               # Exam logic
├── certificaciones.html    # Certificates page
├── certificaciones.css     # Certificates styles
├── certificaciones.js      # Certificates logic
└── UX_UI_DESIGN_SPEC.md    # This document
```

---

## Design Tokens Summary

```css
:root {
  /* Colors */
  --primary: #0d6efd;
  --success: #198754;
  --warning: #ffc107;
  --danger: #dc3545;
  --info: #0dcaf0;
  --dark: #212529;
  --sidebar-bg: #1e293b;
  --content-bg: #f1f5f9;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;

  /* Borders */
  --radius-sm: 8px;
  --radius-md: 15px;
  --radius-pill: 20px;
  --radius-circle: 50%;

  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px rgba(0,0,0,0.15);

  /* Transitions */
  --transition: all 0.3s ease;

  /* Layout */
  --sidebar-width: 260px;
}
```

---

*Document Version: 1.0*
*Last Updated: April 13, 2026*
*Author: SafeIndustrial Design Team*

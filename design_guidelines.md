# Design Guidelines: Multi-Actor E-Commerce Platform

## Design Approach
**System-Based Approach**: Modern application design system optimized for data-dense dashboards and multi-role workflows. Drawing from Material Design principles with contemporary refinements for clarity and efficiency.

## Core Design Principles
1. **Role Clarity**: Each dashboard has distinct layout patterns while maintaining platform consistency
2. **Information Hierarchy**: Clear visual prioritization for critical data (orders, deliveries, messages)
3. **Contextual Density**: Dense information where needed (tables, lists) with breathing room for decision points
4. **Cross-Cultural Design**: RTL-ready layouts supporting French, English, Arabic seamlessly

---

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (UI, body text, data displays)
- Accent: Poppins (headings, dashboard titles)

**Type Scale**:
- Hero/Dashboard Titles: text-4xl, font-bold (Poppins)
- Section Headers: text-2xl, font-semibold (Poppins)
- Card Titles: text-lg, font-medium (Inter)
- Body Text: text-base, font-normal (Inter)
- Metadata/Labels: text-sm, font-medium (Inter)
- Captions/Timestamps: text-xs, font-normal (Inter)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12** consistently
- Micro spacing (gaps, padding): p-2, gap-2
- Standard spacing (cards, sections): p-4, p-6, gap-4
- Major spacing (page sections): p-8, py-12, gap-8

**Grid Structure**:
- Dashboard: Sidebar (w-64 fixed) + Main content (flex-1)
- Product grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Data tables: Full-width responsive with horizontal scroll on mobile
- Chat interface: Fixed sidebar (w-80) + conversation pane

**Container Strategy**:
- Dashboard pages: max-w-7xl mx-auto px-4
- Forms/Details: max-w-3xl for focused tasks
- Full-width tables: w-full with inner padding

---

## Component Library

### Navigation & Layout

**Top Navigation Bar**:
- Height: h-16
- Elements: Logo (left), Language switcher, Theme toggle, Role dropdown, Notifications icon, User avatar
- Shadow: subtle drop shadow
- Sticky positioning

**Sidebar Navigation** (Role-based):
- Width: w-64 on desktop, slide-over on mobile
- Icon + Label pattern for menu items
- Active state: subtle background fill, left border accent
- Grouping: Sections with headers for logical groupings

**Dashboard Cards**:
- Rounded corners: rounded-lg
- Padding: p-6
- Shadow: subtle elevation
- Header: Title + action button/icon right-aligned
- Stat cards: Large number display with label and trend indicator (↑↓)

### Product Management

**Product Grid Cards**:
- Image area: aspect-ratio-square, rounded-t-lg
- Multiple image carousel: Dots navigation overlay
- Content padding: p-4
- Info hierarchy: Product name (text-lg), Price (text-xl font-bold), Stock badge, Category tag

**Product Form**:
- Two-column layout on desktop: md:grid-cols-2
- Dynamic size input: Conditional rendering based on category
- Image upload: Grid preview with drag-to-reorder, max 5 images
- Action buttons: Fixed bottom bar on mobile, inline on desktop

### Order Management

**Order Cards/List Items**:
- Compact list view: Avatar/Icon + Order details + Status badge + Amount + Action button
- Expandable detail panel: Timeline view of status changes
- Status badges: Pill shape (rounded-full), size-specific (px-3 py-1 text-xs)

**Order Detail Page**:
- Three-section layout: Order info (left), Items list (center), Timeline (right, sticky)
- Invoice button: Prominent placement, download icon

### Delivery Interface

**Delivery Dashboard**:
- Split view: List (w-96, scrollable) + Map (flex-1, fixed height)
- Delivery cards: From/To addresses, Product summary, Distance estimate
- Active delivery: Highlighted card with route displayed on map

**Map Integration**:
- Full-height section: min-h-screen or h-[600px]
- Controls overlay: Absolute positioned top-right
- Route polyline: Visible contrast against map

### Messaging System

**Chat Interface**:
- Three-column: Conversations list (w-80) + Active chat + Contact info panel (w-64, collapsible)
- Message bubbles: max-w-md, rounded-2xl, padding p-3
- Sent vs Received: Aligned left/right with distinct backgrounds
- Input area: Fixed bottom, h-16, with attachment icon + send button
- Real-time indicators: Typing status, message status (sent, read)

### Reviews & Ratings

**Review Cards**:
- User avatar + Name + Date (top row)
- Star rating display (read-only): ★★★★☆ pattern
- Comment text: max-w-prose
- Target (product/vendor/driver): Small badge or label

**Rating Input**:
- Large interactive stars: Size-lg, clickable with hover state
- Text area: min-h-32 for comments

### Data Dashboards

**Statistics Overview**:
- 4-column grid on desktop: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Stat cards: Icon (colored background circle) + Number + Label + Change percentage
- Chart containers: min-h-80, responsive aspect ratio

**Data Tables**:
- Header: Sticky with sort indicators
- Row hover: Subtle background change
- Actions column: Icon buttons (edit, delete, view) with tooltips
- Pagination: Bottom-aligned, center
- Mobile: Stack to cards with key information

### Forms & Inputs

**Input Fields**:
- Height: h-12 for consistency
- Border radius: rounded-md
- Label: text-sm font-medium, mb-2
- Helper text: text-xs below input
- Error state: Red border, error message below

**Buttons**:
- Primary: px-6 py-3, rounded-md, font-medium
- Secondary: Outlined variant with border
- Icon buttons: Square (h-10 w-10), rounded-md
- Loading state: Spinner icon centered

**File Upload**:
- Drag-drop zone: Dashed border, min-h-48
- Preview grid: grid-cols-3 gap-4 for uploaded images
- Remove icon: Absolute top-right on preview

---

## Special Considerations

**Multi-Language & RTL**:
- Use logical properties (padding-inline-start instead of padding-left)
- Mirror icons and layouts for RTL languages
- Language indicator: Flag icon + text in top navigation

**Light/Dark Mode**:
- Toggle: Sun/Moon icon in navigation
- Ensure proper contrast for all text on both themes
- Status badges must maintain semantic clarity across modes

**Responsive Breakpoints**:
- Mobile-first approach
- Critical breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation collapses to hamburger menu below md
- Sidebars become slide-overs on mobile
- Grid columns reduce progressively

**Accessibility**:
- Focus states: Visible outline (ring-2) on all interactive elements
- ARIA labels for icon-only buttons
- Keyboard navigation support for all features
- Sufficient contrast ratios for all text

---

## Images

**Product Images**: Required throughout product cards, detail pages, order summaries - clear, high-quality product photography with white/neutral backgrounds

**User Avatars**: Profile pictures for clients, vendors, delivery drivers in navigation, chat, and review cards - circular crop (rounded-full)

**Delivery Proof Photos**: Uploaded by drivers as delivery confirmation - displayed in order timeline with lightbox view

**Dashboard Illustrations**: Optional empty state illustrations for zero-data scenarios (no orders, no products) - friendly, minimal line art

**Map Integration**: OpenStreetMap tiles with custom markers for delivery locations and routes

No large hero image required - this is an application interface focused on functionality over marketing appeal.
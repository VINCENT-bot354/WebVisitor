# Design Guidelines for PDF Batch Filler Tool

## Design Approach
**System-Based Approach**: Utility-focused productivity tool using **Fluent Design System** principles for enterprise-grade functionality with clean, professional aesthetics suitable for document processing workflows.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: 220 100% 50% (Microsoft Blue)
- Surface: 0 0% 98% (Near white)
- Border: 220 13% 91% (Light gray)
- Text: 220 9% 46% (Dark gray)

**Dark Mode:**
- Primary: 220 100% 60% (Lighter blue)
- Surface: 220 13% 18% (Dark surface)
- Border: 220 13% 28% (Border gray)
- Text: 220 9% 85% (Light text)

### B. Typography
- **Primary Font**: Inter (via Google Fonts CDN)
- **Monospace**: JetBrains Mono (for file names)
- **Hierarchy**: text-sm, text-base, text-lg, text-xl for UI elements
- **Weight**: font-normal (400), font-medium (500), font-semibold (600)

### C. Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, 8
- `p-4` for component padding
- `gap-6` for section spacing
- `m-2` for small margins
- `h-8` for input heights

### D. Component Library

**Main Interface:**
- **Left Sidebar** (w-80): PDF upload, font controls panel with file browser styling
- **Center Canvas** (flex-1): PDF preview with overlay text fields, drag handles
- **Right Panel** (w-64): Certificate list, batch controls

**Font Controls Panel:**
- Dropdown for font family (populated from /fonts directory)
- Number input for font size (12-72px range)
- Color picker with preset swatches
- Bold toggle button
- "Add Font" upload button with file browser styling

**Text Field Interaction:**
- Click-to-edit overlay fields on PDF
- Drag handles (small squares) on selected text for repositioning
- Visual feedback: blue outline on selection, subtle shadow on drag
- Font settings apply only to newly typed text

**Certificate Management:**
- Plus button (fixed bottom-right) for duplicating certificates
- Numbered tabs (Certificate 1, Certificate 2, etc.)
- Delete button (×) on each tab
- Settings persistence across certificates

**Download Controls:**
- Primary action: "Download All" button (prominent, blue)
- Modal with radio options: "Individual Files" vs "ZIP Archive"
- Progress indicator during batch processing

**Navigation:**
- Clean header with app title and mode toggle
- Breadcrumb-style progress indicator
- Minimal, professional toolbar

### E. Interactions
**Drag and Drop:**
- Smooth dragging with ghost preview
- Snap-to-grid guidelines (optional)
- Elastic bounce on invalid drop zones

**File Management:**
- Native file picker styling for PDF upload
- Font file drag-and-drop zone
- Real-time font preview in dropdown

**Responsive Behavior:**
- Sidebar collapses on mobile
- PDF canvas scales proportionally
- Touch-friendly drag handles (larger on mobile)

## Key Design Principles
1. **Document-First**: PDF preview dominates the interface
2. **Progressive Disclosure**: Advanced features in collapsible panels
3. **Immediate Feedback**: Real-time preview of all formatting changes
4. **Batch Efficiency**: Clear visual hierarchy for managing multiple certificates
5. **Professional Aesthetics**: Clean, enterprise-appropriate styling suitable for business use
# SpeakBoard AAC - System Architecture

## Overview

SpeakBoard is a production-grade Augmentative and Alternative Communication (AAC) web application built with modern web technologies. This document outlines the complete technical architecture, design decisions, and implementation details.

---

## Table of Contents

1. [Technology Stack](#technology-stack)
2. [Project Structure](#project-structure)
3. [Architecture Patterns](#architecture-patterns)
4. [State Management](#state-management)
5. [Data Layer](#data-layer)
6. [Component Architecture](#component-architecture)
7. [Responsive Design & Device Scaling](#responsive-design--device-scaling)
8. [Type System](#type-system)
9. [Speech Synthesis](#speech-synthesis)
10. [Accessibility Implementation](#accessibility-implementation)
11. [Performance Optimizations](#performance-optimizations)
12. [Offline Support](#offline-support)
13. [Security Considerations](#security-considerations)
14. [Scalability](#scalability)
15. [Testing Strategy](#testing-strategy)
16. [Deployment](#deployment)

---

## Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI library with concurrent features |
| TypeScript | 5.x | Type safety and developer experience |
| Vite | 7.x | Build tool and development server |
| Tailwind CSS | 4.x | Utility-first CSS framework |

### Supporting Libraries

| Library | Purpose |
|---------|---------|
| Lucide React | Icon system (tree-shakeable) |
| clsx | Conditional class name construction |
| tailwind-merge | Tailwind class conflict resolution |

### Browser APIs

| API | Purpose |
|-----|---------|
| Web Speech API | Text-to-speech synthesis |
| LocalStorage | Persistent settings storage |
| IndexedDB | Large data storage (future) |
| Service Worker | Offline functionality (future) |

---

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Select.tsx
│   │   ├── Slider.tsx
│   │   └── Toggle.tsx
│   ├── AACBoard.tsx     # Main communication board
│   ├── AACButton.tsx    # Individual AAC tile
│   ├── AnalyticsPanel.tsx
│   ├── ButtonEditor.tsx
│   ├── CategoryTabs.tsx
│   ├── ErrorBoundary.tsx
│   ├── Layout.tsx
│   ├── MessageBar.tsx
│   ├── MobileNav.tsx
│   ├── PhraseBuilder.tsx
│   ├── ProfileManager.tsx
│   ├── SettingsPanel.tsx
│   └── Toolbar.tsx
├── context/             # React Context providers
│   └── AACContext.tsx   # Global state management
├── data/                # Static data and defaults
│   ├── categories.ts    # Category definitions
│   ├── profiles.ts      # Default user profiles
│   └── vocabulary.ts    # Starter vocabulary (200+ items)
├── hooks/               # Custom React hooks
│   ├── useLocalStorage.ts
│   └── useSpeech.ts
├── types/               # TypeScript type definitions
│   └── aac.ts
├── utils/               # Utility functions
│   ├── cn.ts           # Class name utility
│   ├── id.ts           # ID generation
│   ├── storage.ts      # Storage helpers
│   └── validators.ts   # Data validation
├── App.tsx              # Application entry
├── main.tsx             # React DOM mounting
└── index.css            # Global styles

public/
├── manifest.json        # PWA manifest
└── icons/              # App icons
```

---

## Architecture Patterns

### Component-Driven Architecture

The application follows a strict component-driven architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                            │
│  ┌───────────────────────────────────────────────────┐  │
│  │                 ErrorBoundary                     │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │              AACProvider                    │  │  │
│  │  │  ┌───────────────────────────────────────┐  │  │  │
│  │  │  │              Layout                   │  │  │  │
│  │  │  │  ┌─────────────────────────────────┐  │  │  │  │
│  │  │  │  │  Toolbar | Views | MobileNav    │  │  │  │  │
│  │  │  │  └─────────────────────────────────┘  │  │  │  │
│  │  │  └───────────────────────────────────────┘  │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Unidirectional Data Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    Action    │ ──▶ │   Reducer    │ ──▶ │    State     │
└──────────────┘     └──────────────┘     └──────────────┘
       ▲                                         │
       │                                         │
       │                                         ▼
       │                                  ┌──────────────┐
       └────────────────────────────────  │  Component   │
                                          └──────────────┘
```

### Container/Presentational Pattern

- **Container Components**: Connect to context, handle logic
- **Presentational Components**: Pure UI, receive props
- **UI Primitives**: Generic, reusable, no business logic

---

## State Management

### Context + useReducer Pattern

The application uses React Context combined with `useReducer` for predictable state management without external dependencies.

#### State Structure

```typescript
interface AppState {
  view: AppView;                    // Current view/page
  settings: AppSettings;            // Persisted settings
  currentCategory: CategoryId;      // Active category
  phrase: PhraseWord[];            // Current sentence
  searchQuery: string;             // Search filter
  editor: EditorState;             // Editor modal state
  analytics: Record<string, ButtonAnalytics[]>;
  sessionStart: number;            // Session timestamp
  toast: Toast | null;             // Notification state
}
```

#### Action Types

```typescript
type Action =
  | { type: "HYDRATE"; payload: Partial<AppState> }
  | { type: "SET_VIEW"; payload: AppView }
  | { type: "SET_ACTIVE_PROFILE"; payload: string | null }
  | { type: "CREATE_PROFILE"; payload: Partial<UserProfile> }
  | { type: "UPDATE_PROFILE"; payload: { id: string; updates: Partial<UserProfile> } }
  | { type: "DELETE_PROFILE"; payload: string }
  | { type: "DUPLICATE_PROFILE"; payload: string }
  | { type: "ADD_TO_PHRASE"; payload: AACButtonData }
  | { type: "REMOVE_FROM_PHRASE"; payload: string }
  | { type: "REORDER_PHRASE"; payload: { from: number; to: number } }
  | { type: "CLEAR_PHRASE" }
  | { type: "SET_CATEGORY"; payload: CategoryId }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "OPEN_EDITOR"; payload: { mode: EditorMode; button?: AACButtonData } }
  | { type: "CLOSE_EDITOR" }
  | { type: "SAVE_BUTTON"; payload: AACButtonData }
  | { type: "DELETE_BUTTON"; payload: string }
  | { type: "TOGGLE_FAVOURITE"; payload: string }
  | { type: "RECORD_PRESS"; payload: AACButtonData }
  | { type: "IMPORT_PROFILE"; payload: { profile: UserProfile; analytics?: ButtonAnalytics[] } }
  | { type: "RESET_ANALYTICS"; payload?: string }
  | { type: "SHOW_TOAST"; payload: { message: string; type: ToastType } }
  | { type: "HIDE_TOAST" };
```

#### State Persistence

State is automatically persisted to localStorage on changes:

```typescript
const persistSettings = (settings: AppSettings) => saveSettings(settings);
const persistAnalytics = (analytics: Record<string, ButtonAnalytics[]>) => saveAnalytics(analytics);
```

---

## Data Layer

### Storage Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Application Layer                     │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Storage Utilities                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │ loadSettings│  │saveSettings │  │ exportToJSON    │  │
│  │ loadAnalytics│ │saveAnalytics│  │ readJSONFile    │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Browser Storage                        │
│  ┌────────────────────┐  ┌───────────────────────────┐  │
│  │    LocalStorage    │  │    IndexedDB (future)     │  │
│  │  • Settings        │  │  • Large images           │  │
│  │  • Analytics       │  │  • Audio recordings       │  │
│  │  • Profiles        │  │  • Offline cache          │  │
│  └────────────────────┘  └───────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Data Models

#### User Profile

```typescript
interface UserProfile {
  id: string;
  name: string;
  age?: number;
  communicationLevel: "emergent" | "beginner" | "intermediate" | "advanced";
  preferredGridSize: GridSize;
  theme: "light" | "high-contrast" | "soft";
  textSize: "small" | "medium" | "large" | "extra-large";
  reducedMotion: boolean;
  colorBlindMode: boolean;
  voiceUri?: string;
  voiceLocale: string;
  speechRate: number;
  speechPitch: number;
  speechVolume: number;
  autoSpeak: boolean;
  favouriteIds: string[];
  buttonOrder: Record<CategoryId, string[]>;
  customButtons: AACButtonData[];
  createdAt: number;
  updatedAt: number;
}
```

#### AAC Button

```typescript
interface AACButtonData {
  id: string;
  label: string;
  speak: string;
  category: CategoryId;
  symbolType: SymbolType;
  symbolValue: string;
  color: string;
  priority: number;
  imageUrl?: string;
  isCustom: boolean;
  createdAt: number;
  updatedAt: number;
}
```

### Import/Export Format

```typescript
interface ExportData {
  version: string;
  exportedAt: string;
  profile: UserProfile;
  analytics: ButtonAnalytics[];
}
```

---

## Component Architecture

### UI Component Hierarchy

```
Layout
├── Toolbar
│   ├── Logo
│   ├── Navigation Tabs
│   └── Quick Actions
├── Main Content
│   ├── Board View
│   │   ├── MessageBar
│   │   │   ├── Phrase Display
│   │   │   ├── Speak Button
│   │   │   └── Clear Button
│   │   ├── PhraseBuilder
│   │   │   └── Reorderable Word Chips
│   │   ├── CategoryTabs
│   │   │   ├── Search Input
│   │   │   └── Category Buttons
│   │   └── AACBoard
│   │       └── AACButtonTile (grid)
│   ├── Profiles View
│   │   └── ProfileManager
│   ├── Analytics View
│   │   └── AnalyticsPanel
│   └── Settings View
│       └── SettingsPanel
├── MobileNav
└── ButtonEditor (Modal)
```

### Component Design Principles

1. **Single Responsibility**: Each component has one clear purpose
2. **Composition over Inheritance**: Build complex UI from simple parts
3. **Props Down, Events Up**: Unidirectional data flow
4. **Controlled Components**: Form state managed externally
5. **Accessibility First**: ARIA attributes, keyboard support

---

## Responsive Design & Device Scaling

### Overview

SpeakBoard is designed as a **tablet-first** application with full support for:

- iPhones (SE to Pro Max)
- iPads (Mini, Air, Pro)
- Android phones and tablets
- Desktop browsers

### Viewport Hook

The `useViewportSize` hook provides real-time device detection:

```typescript
interface ViewportSize {
  width: number;
  height: number;
  isPortrait: boolean;
  isLandscape: boolean;
  isMobile: boolean;       // < 640px
  isTablet: boolean;       // 640px - 1024px
  isDesktop: boolean;      // > 1024px
  isSmallPhone: boolean;   // < 375px (iPhone SE, etc.)
  deviceType: "phone" | "tablet" | "desktop";
}
```

### Breakpoint System

| Breakpoint | Width | Devices |
|------------|-------|---------|
| `isSmallPhone` | < 375px | iPhone SE, older devices |
| `isMobile` | < 640px | All phones |
| `isTablet` | 640px - 1024px | iPads, Android tablets |
| `isDesktop` | ≥ 1024px | Desktop, large tablets |

### Dynamic Viewport Height

Handles mobile browser chrome (Safari address bar, etc.):

```css
/* CSS Variables */
--vh: 1vh;  /* Standard */
--dvh: 1dvh; /* Dynamic viewport height */

/* Full height that works on iOS Safari */
min-height: 100dvh;
min-height: -webkit-fill-available;
```

### Safe Area Handling

For notched devices (iPhone X+, etc.):

```css
/* Safe area insets */
padding-top: env(safe-area-inset-top, 0px);
padding-bottom: env(safe-area-inset-bottom, 0px);
padding-left: env(safe-area-inset-left, 0px);
padding-right: env(safe-area-inset-right, 0px);
```

### AAC Grid Scaling

The AAC button grid automatically scales based on:

1. **Device type** (phone/tablet/desktop)
2. **Viewport height** (accounts for UI chrome)
3. **User preference** (grid size setting)

```typescript
// Dynamic grid sizing
const getGridStyles = () => {
  if (isMobile) {
    // On phones: maximize vertical space
    const availableHeight = height - 280; // Header + message bar + nav
    return { height: `${Math.max(availableHeight, 200)}px` };
  }
  if (isTablet) {
    // On tablets: square aspect ratio
    return { maxHeight: "60vh", aspectRatio: "1 / 1" };
  }
  // Desktop: larger area
  return { maxHeight: "70vh", aspectRatio: "1 / 1" };
};
```

### Button Scaling

AAC buttons scale dynamically:

| Grid Size | Mobile Text | Tablet/Desktop Text |
|-----------|-------------|---------------------|
| 6×6 | text-xs | text-sm |
| 5×5 | text-xs | text-base |
| 4×4 | text-sm | text-lg |
| 3×3 | text-base | text-xl |
| 2×2 | text-lg | text-2xl |

### Touch Target Compliance

All interactive elements meet WCAG 2.5.5 (44×44px minimum):

```css
.touch-target-aac {
  min-width: 44px;
  min-height: 44px;
}

.touch-target-lg {
  min-width: 56px;
  min-height: 56px;
}
```

### Navigation Patterns

| Device | Navigation |
|--------|------------|
| Mobile | Fixed bottom nav bar |
| Tablet | Bottom nav + header actions |
| Desktop | Full header navigation |

### Input Handling

Prevents unwanted zoom on iOS:

```css
/* Minimum 16px font prevents auto-zoom on iOS */
input, select, textarea {
  font-size: 16px;
}

/* Prevents double-tap zoom */
button {
  touch-action: manipulation;
}
```

### Modal Behavior

| Device | Modal Style |
|--------|-------------|
| Mobile | Full-width, slides up from bottom |
| Tablet/Desktop | Centered, max-width constrained |

### Testing Matrix

| Device | Viewport | Test Priority |
|--------|----------|---------------|
| iPhone SE | 375×667 | Critical |
| iPhone 14 | 390×844 | Critical |
| iPhone 14 Pro Max | 430×932 | High |
| iPad Mini | 768×1024 | Critical |
| iPad Pro 11" | 834×1194 | High |
| iPad Pro 12.9" | 1024×1366 | High |
| Desktop 1080p | 1920×1080 | Medium |
| Desktop 4K | 3840×2160 | Low |

---

## Type System

### Core Types

```typescript
// Grid configuration
type GridSize = 2 | 3 | 4 | 5 | 6;

// Category identifiers (16 categories)
type CategoryId =
  | "people" | "food" | "drink" | "actions"
  | "places" | "questions" | "feelings" | "school"
  | "work" | "home" | "medical" | "emergency"
  | "pronouns" | "descriptors" | "social" | "custom";

// Symbol types for buttons
type SymbolType = "emoji" | "icon" | "image" | "letter";

// Navigation views
type AppView = "board" | "editor" | "profiles" | "settings" | "analytics";
```

### Type Safety Features

- Strict null checks enabled
- No implicit any
- Exhaustive switch statements for actions
- Generic types for reusable components
- Discriminated unions for type narrowing

---

## Speech Synthesis

### Architecture

```
┌───────────────────────────────────────────────────────────┐
│                      useSpeech Hook                        │
├───────────────────────────────────────────────────────────┤
│  • Voice enumeration                                       │
│  • Utterance creation                                      │
│  • Rate/pitch/volume control                               │
│  • Speaking state management                               │
│  • Locale filtering                                        │
└───────────────────────────────────────────────────────────┘
                           │
                           ▼
┌───────────────────────────────────────────────────────────┐
│                  Web Speech API                            │
│  ┌─────────────────┐  ┌─────────────────────────────────┐ │
│  │ speechSynthesis │  │ SpeechSynthesisUtterance        │ │
│  │  .getVoices()   │  │  .text, .voice, .rate, .pitch   │ │
│  │  .speak()       │  │  .volume, .onend, .onerror      │ │
│  │  .cancel()      │  │                                 │ │
│  └─────────────────┘  └─────────────────────────────────┘ │
└───────────────────────────────────────────────────────────┘
```

### Supported Locales

- `en-AU` - English (Australia)
- `en-GB` - English (United Kingdom)
- `en-US` - English (United States)

### Speech Options

| Option | Range | Default |
|--------|-------|---------|
| Rate | 0.5 - 2.0 | 1.0 |
| Pitch | 0.5 - 2.0 | 1.0 |
| Volume | 0 - 1.0 | 1.0 |

---

## Accessibility Implementation

### WCAG 2.2 AA Compliance

#### Perceivable

- **Text Alternatives**: All images have alt text
- **Adaptable**: Content works in multiple layouts
- **Distinguishable**: 
  - Color contrast ratio ≥ 4.5:1
  - Text resizable up to 200%
  - High contrast mode available

#### Operable

- **Keyboard Accessible**: 
  - All interactive elements focusable
  - No keyboard traps
  - Tab order follows visual order
- **Enough Time**: No time limits on interactions
- **Navigable**:
  - Skip links (future)
  - Focus visible indicators
  - Logical heading hierarchy

#### Understandable

- **Readable**: Clear, simple language
- **Predictable**: Consistent navigation
- **Input Assistance**: 
  - Error prevention
  - Clear labels
  - Contextual help

#### Robust

- **Compatible**: 
  - Valid HTML
  - ARIA roles and properties
  - Screen reader tested

### Accessibility Features

```typescript
// Focus management
focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40

// Screen reader support
aria-label, aria-selected, aria-live, role="tablist", role="dialog"

// Reduced motion
@media (prefers-reduced-motion: reduce) {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}

// High contrast mode
@media (prefers-contrast: more) {
  border-color: currentColor;
}
```

---

## Performance Optimizations

### React Optimizations

1. **Memoization**
   ```typescript
   const filteredButtons = useMemo(() => {...}, [deps]);
   const handlePress = useCallback((button) => {...}, [deps]);
   ```

2. **Code Splitting** (future)
   ```typescript
   const SettingsPanel = lazy(() => import('./SettingsPanel'));
   ```

3. **Virtual Scrolling** (future for large button sets)

### Rendering Optimizations

- Grid layout with CSS Grid (GPU accelerated)
- Transform animations (compositor-only)
- Image lazy loading
- Minimal re-renders via context splitting

### Bundle Optimizations

- Tree-shaking for icons
- Single-file output for offline use
- CSS purging via Tailwind
- TypeScript strict mode for smaller output

---

## Offline Support

### Current Implementation

- LocalStorage for settings persistence
- No network dependency for core features
- Static vocabulary bundled with app

### Future PWA Implementation

```
┌───────────────────────────────────────────────────────────┐
│                    Service Worker                          │
├───────────────────────────────────────────────────────────┤
│  Cache Strategy: Cache-First for static assets            │
│  Network Strategy: Network-First for API calls            │
│  Background Sync: Deferred analytics upload               │
└───────────────────────────────────────────────────────────┘
```

---

## Security Considerations

### Data Privacy

- **Local-only storage**: No data leaves the device
- **No authentication required**: No user accounts
- **No telemetry**: No external analytics
- **Export encryption**: (future) Optional password protection

### Content Security

- No external scripts loaded
- No iframe embedding
- Sanitized user input for custom buttons
- Image upload validation

---

## Scalability

### Current Limits

| Resource | Limit | Notes |
|----------|-------|-------|
| Profiles | ~100 | LocalStorage limit |
| Custom Buttons | ~500 per profile | Performance threshold |
| Vocabulary | 200+ starter items | Extensible |
| Categories | 16 built-in | Custom category support (future) |

### Horizontal Scaling (Future)

- Cloud sync via optional backend
- Multi-device profile sharing
- Collaborative vocabulary building
- Institution-level management

---

## Testing Strategy

### Unit Testing (Recommended)

```typescript
// Component tests
describe('AACButtonTile', () => {
  it('renders label and symbol', () => {...});
  it('calls onPress when clicked', () => {...});
  it('applies custom color', () => {...});
});

// Hook tests
describe('useSpeech', () => {
  it('enumerates available voices', () => {...});
  it('speaks text with correct rate', () => {...});
});

// Reducer tests
describe('reducer', () => {
  it('adds button to phrase', () => {...});
  it('persists profile changes', () => {...});
});
```

### Integration Testing

- User flow: Select profile → Navigate categories → Build phrase → Speak
- Profile management: Create → Edit → Export → Import
- Settings: Change grid size → Verify layout update

### Accessibility Testing

- axe-core automated testing
- NVDA/VoiceOver manual testing
- Keyboard-only navigation testing
- Color contrast verification

### Manual Testing Checklist

- [ ] All buttons produce speech output
- [ ] Grid sizes render correctly (2x2 to 6x6)
- [ ] Profile switching works
- [ ] Custom buttons persist across reloads
- [ ] Export/import maintains data integrity
- [ ] Works offline after initial load
- [ ] Touch targets are minimum 44x44px
- [ ] Focus indicators are visible

---

## Deployment

### Build Process

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Output

Single HTML file with embedded CSS/JS for maximum portability:

```
dist/
└── index.html    # Complete application
```

### Hosting Requirements

- Any static file server
- No backend required
- No database required
- HTTPS recommended for PWA features

### Recommended Platforms

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Self-hosted (nginx, Apache)

---

## Future Roadmap

### Phase 1: Enhanced Offline
- Service Worker implementation
- IndexedDB for large data
- Background sync

### Phase 2: Advanced Features
- Symbol libraries (PCS, SymbolStix)
- Voice recording for custom audio
- Scanning input method
- Switch access support

### Phase 3: Collaboration
- Cloud sync (optional)
- Profile sharing
- Vocabulary marketplace
- Multi-user support

### Phase 4: AI Integration
- Predictive button suggestions
- Automatic phrase completion
- Context-aware vocabulary
- Natural language generation

---

## Contributing

See CONTRIBUTING.md for guidelines on:
- Code style
- Commit conventions
- Pull request process
- Issue reporting

---

## License

This project is intended for educational and research purposes.
NOT a certified medical device.

---

*Last updated: 2024*
*Architecture version: 1.0.0*

# SpeakBoard AAC

## A Modern Augmentative and Alternative Communication Platform

<div align="center">

![SpeakBoard Logo](https://img.shields.io/badge/💬-SpeakBoard-2563eb?style=for-the-badge&labelColor=1e40af)

[![React](https://img.shields.io/badge/React-19.x-61dafb?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.x-06b6d4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-green?style=flat-square)](https://www.w3.org/WAI/WCAG22/quickref/)

**Professional-grade AAC system for education, research, and speech pathology training**

[Live Demo](#) · [Documentation](#documentation) · [Report Bug](#) · [Request Feature](#)

</div>

---

## ⚠️ Important Notice

> **This application is intended for educational, research, and training purposes only.**
> 
> SpeakBoard is **NOT a certified medical device** and should not be used as a replacement for professionally prescribed AAC systems. For clinical use, please consult qualified speech-language pathologists and use certified AAC solutions.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Target Audience](#target-audience)
- [System Requirements](#system-requirements)
- [Getting Started](#getting-started)
- [User Guide](#user-guide)
- [Technical Documentation](#technical-documentation)
- [Accessibility](#accessibility)
- [Educational Use Cases](#educational-use-cases)
- [Research Applications](#research-applications)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Acknowledgments](#acknowledgments)

---

## Overview

### What is AAC?

**Augmentative and Alternative Communication (AAC)** encompasses communication methods used to supplement or replace speech for individuals with complex communication needs. AAC includes:

- **Unaided systems**: Sign language, gestures, facial expressions
- **Aided systems**: Communication boards, speech-generating devices, apps

### What is SpeakBoard?

SpeakBoard is a modern, web-based AAC application that provides:

- **Symbol-based communication** using emoji and custom images
- **Text-to-speech output** with multiple voice options
- **Phrase building** for constructing sentences
- **Customisable vocabulary** organised by categories
- **Multiple user profiles** with individual preferences
- **Educational analytics** for tracking usage patterns

### Design Philosophy

SpeakBoard is designed with the same professional quality expected from commercial AAC platforms like:

- Proloquo2Go (AssistiveWare)
- TD Snap (Tobii Dynavox)
- TouchChat (PRC-Saltillo)
- LAMP Words for Life

While not intended for clinical deployment, SpeakBoard serves as:

1. A **learning tool** for speech pathology students
2. A **demonstration platform** for AAC concepts
3. A **research prototype** for AAC interface studies
4. A **portfolio project** showcasing AAC design principles

---

## Key Features

### 🎯 Communication Board

<table>
<tr>
<td width="50%">

**Flexible Grid Layouts**
- 2×2 grid for emergent communicators
- 3×3 to 4×4 for developing users
- 5×5 to 6×6 for advanced users
- Instant layout switching

</td>
<td width="50%">

**Smart Button Design**
- Large touch targets (WCAG compliant)
- High-contrast colour coding
- Emoji symbols (universal recognition)
- Custom image upload support

</td>
</tr>
</table>

### 🗣️ Speech Synthesis

| Feature | Description |
|---------|-------------|
| **Browser-native TTS** | Uses Web Speech API for reliable output |
| **Multiple voices** | Support for Australian, British, and American English |
| **Adjustable rate** | 0.5× to 2.0× speed control |
| **Pitch control** | Voice pitch customisation |
| **Volume control** | Independent volume adjustment |
| **Auto-speak mode** | Speak each button immediately when tapped |

### 📝 Phrase Builder

The phrase builder allows users to construct complete sentences:

```
[I] + [want] + [water] → "I want water" → 🔊 Speak
```

Features:
- Word-by-word construction
- Drag to reorder words
- Remove individual words
- Clear entire phrase
- Speak complete sentence

### 📚 Core Vocabulary

SpeakBoard includes **200+ starter vocabulary items** across 16 categories:

| Category | Examples | Use Case |
|----------|----------|----------|
| **Pronouns** | I, you, me, my, we | Sentence starters |
| **Actions** | want, need, go, help, like | Verbs and requests |
| **Food** | apple, bread, pizza, breakfast | Meal times |
| **Drink** | water, milk, juice, coffee | Hydration needs |
| **Places** | home, school, toilet, bedroom | Location communication |
| **People** | mum, dad, friend, teacher | Referring to others |
| **Feelings** | happy, sad, tired, scared | Emotional expression |
| **Descriptors** | big, small, red, more | Modifying concepts |
| **Questions** | what, where, why, when | Inquiry support |
| **Social** | hello, goodbye, please, sorry | Social interaction |
| **School** | book, pencil, computer, read | Educational settings |
| **Home** | TV, bed, toys, pet | Domestic environment |
| **Work** | meeting, email, break, boss | Workplace communication |
| **Medical** | doctor, medicine, pain, head | Health communication |
| **Emergency** | help, ambulance, hurt, lost | Safety and urgency |
| **Custom** | User-created buttons | Personalisation |

### 👤 User Profiles

Each profile stores individual preferences:

```yaml
Profile Configuration:
  - Name and age
  - Communication level (emergent/beginner/intermediate/advanced)
  - Preferred grid size (2×2 to 6×6)
  - Theme (light/soft/high-contrast)
  - Text size (small to extra-large)
  - Speech settings (voice, rate, pitch, volume)
  - Favourite buttons
  - Custom vocabulary
  - Button arrangement
```

**Pre-configured Example Profiles:**

| Profile | Age | Level | Grid | Notes |
|---------|-----|-------|------|-------|
| Toddler | 3 | Emergent | 4×4 | Core vocabulary focus |
| Teenager | 14 | Intermediate | 5×5 | Social and school emphasis |
| Adult | 35 | Advanced | 6×6 | Full vocabulary access |
| Aphasia Example | 62 | Intermediate | 4×4 | High contrast, larger text |
| Autism Example | 10 | Beginner | 3×3 | Reduced stimulation |

### ✏️ Button Editor

Create and customise AAC buttons without any coding:

1. **Label**: Display text on the button
2. **Spoken phrase**: What the device says (can differ from label)
3. **Symbol**: Choose from 100+ emoji or upload custom image
4. **Category**: Organise into categories
5. **Colour**: Select from 16 accessible colours
6. **Preview**: See changes in real-time

### 🔍 Search

Instant search across all vocabulary:

- Search by label
- Search by spoken phrase
- Search by category
- Search by symbol/emoji
- Results appear immediately

### 📊 Educational Analytics

Track usage patterns for educational assessment:

- Most used buttons
- Most used categories
- Session duration
- Unique buttons used
- Usage over time

**Privacy Note**: All analytics stored locally on device only.

### 📦 Import/Export

Full backup and restore capability:

```json
{
  "version": "1.0.0",
  "exportedAt": "2024-01-15T10:30:00Z",
  "profile": {
    "name": "Example User",
    "customButtons": [...],
    "favouriteIds": [...]
  },
  "analytics": [...]
}
```

---

## Target Audience

### Primary Users

| Audience | Use Case |
|----------|----------|
| **Speech Pathology Students** | Learning AAC principles and interface design |
| **University Supervisors** | Demonstrating AAC concepts in lectures |
| **Clinical Educators** | Training future clinicians |
| **Researchers** | Prototyping AAC interface studies |
| **Parents/Carers** | Understanding AAC before purchasing commercial systems |

### Demonstration Scenarios

1. **Classroom Demonstration**
   - Show different grid sizes for different communication levels
   - Demonstrate phrase building process
   - Explain vocabulary organisation principles

2. **Research Prototype**
   - Test new AAC interface concepts
   - Gather usability data
   - Compare layout effectiveness

3. **Parent Education**
   - Introduce AAC concepts
   - Show what symbol-based communication looks like
   - Explain customisation options

---

## System Requirements

### Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Firefox | 90+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| iOS Safari | 14+ | ✅ Full support |
| Chrome Android | 90+ | ✅ Full support |

### Device Recommendations

| Device Type | Minimum | Recommended |
|-------------|---------|-------------|
| **Tablet** | iPad Air 2 / Android 7+ | iPad Pro / Modern Android tablet |
| **Screen Size** | 9.7" | 10.5"+ |
| **Touch** | Capacitive | Capacitive with palm rejection |
| **Audio** | Built-in speaker | External speaker for volume |

### Accessibility Requirements

- Screen reader: VoiceOver, NVDA, JAWS compatible
- Switch access: Keyboard navigation supported
- Display: Works at 200% zoom
- Colour: High contrast mode available

---

## Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/speakboard-aac.git

# Navigate to project
cd speakboard-aac

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Quick Start

1. **Select a Profile**
   - Go to Profiles tab
   - Choose a pre-configured profile or create new

2. **Navigate Categories**
   - Use category tabs to browse vocabulary
   - Or use search for specific words

3. **Build a Phrase**
   - Tap buttons to add words to phrase
   - View phrase in message bar at top

4. **Speak**
   - Tap the Speak button to hear the phrase
   - Enable auto-speak for immediate feedback

5. **Customise**
   - Tap + Button to create custom vocabulary
   - Go to Settings to adjust speech and display

---

## User Guide

### Basic Communication Flow

```
┌─────────────────────────────────────────────────────────────┐
│  Message Bar: [I] [want] [water]              [Speak][Clear]│
├─────────────────────────────────────────────────────────────┤
│  Categories: [Pronouns] [Actions] [Food] [Drink] ...       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                           │
│  │  💧 │ │  🥛 │ │  🧃 │ │  ☕ │                           │
│  │Water│ │Milk │ │Juice│ │ Tea │                           │
│  └─────┘ └─────┘ └─────┘ └─────┘                           │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                           │
│  │  🍊 │ │  🍵 │ │  🍫 │ │  🥤 │                           │
│  │O.J. │ │Green│ │Cocoa│ │Soda │                           │
│  └─────┘ └─────┘ └─────┘ └─────┘                           │
└─────────────────────────────────────────────────────────────┘
```

### Creating Custom Buttons

1. Tap **+ Button** in toolbar
2. Enter the **label** (display text)
3. Enter the **spoken phrase** (what device says)
4. Select a **symbol** from emoji grid or upload image
5. Choose a **category** for organisation
6. Pick a **colour** for visual distinction
7. Preview and tap **Save**

### Managing Profiles

| Action | Steps |
|--------|-------|
| **Create** | Profiles → New Profile → Fill details → Create |
| **Switch** | Profiles → Tap profile → Activate |
| **Edit** | Profiles → Settings icon → Modify → Save |
| **Duplicate** | Profiles → Copy icon on profile card |
| **Export** | Profiles → Download icon on profile card |
| **Import** | Profiles → Import button → Select file |
| **Delete** | Profiles → Trash icon → Confirm |

### Adjusting Settings

**Speech Settings:**
- Voice Language: Australian, British, or American English
- Voice Selection: Choose from available system voices
- Speech Rate: Slower (0.5×) to faster (2.0×)
- Pitch: Lower to higher voice pitch
- Volume: Quiet to loud
- Auto-speak: Immediate playback on button tap

**Display Settings:**
- Grid Size: 2×2 through 6×6
- Text Size: Small, Medium, Large, Extra Large
- Theme: Light, Soft, High Contrast
- Reduced Motion: Minimize animations
- Colour Blind Mode: Pattern-based differentiation

---

## Technical Documentation

For complete technical details, see:

- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture
- [API Documentation](#) - Component APIs
- [Type Definitions](./src/types/aac.ts) - TypeScript types

### Project Structure

```
src/
├── components/     # UI components
├── context/        # State management
├── data/          # Static data
├── hooks/         # Custom hooks
├── types/         # Type definitions
└── utils/         # Utility functions
```

### Key Technologies

- **React 19**: UI library with concurrent features
- **TypeScript 5**: Type-safe development
- **Tailwind CSS 4**: Utility-first styling
- **Web Speech API**: Browser-native TTS
- **LocalStorage**: Persistent data storage

---

## Accessibility

### WCAG 2.2 AA Compliance

SpeakBoard is designed to meet WCAG 2.2 Level AA guidelines:

#### Perceivable

| Criterion | Implementation |
|-----------|----------------|
| 1.1.1 Non-text Content | All buttons have text labels |
| 1.3.1 Info and Relationships | Semantic HTML, ARIA roles |
| 1.4.1 Use of Colour | Icons and text supplement colour |
| 1.4.3 Contrast | ≥4.5:1 for all text |
| 1.4.4 Resize Text | Works at 200% zoom |
| 1.4.10 Reflow | Single column at narrow widths |

#### Operable

| Criterion | Implementation |
|-----------|----------------|
| 2.1.1 Keyboard | Full keyboard navigation |
| 2.1.2 No Keyboard Trap | Escape closes modals |
| 2.4.3 Focus Order | Logical tab sequence |
| 2.4.7 Focus Visible | Clear focus indicators |
| 2.5.5 Target Size | ≥44×44px touch targets |

#### Understandable

| Criterion | Implementation |
|-----------|----------------|
| 3.1.1 Language | `lang="en"` declared |
| 3.2.1 On Focus | No context changes on focus |
| 3.2.2 On Input | Predictable behaviour |
| 3.3.1 Error Identification | Clear error messages |

#### Robust

| Criterion | Implementation |
|-----------|----------------|
| 4.1.1 Parsing | Valid HTML |
| 4.1.2 Name, Role, Value | ARIA attributes |
| 4.1.3 Status Messages | Live regions for updates |

### Accessibility Features

- **Keyboard Navigation**: Tab, Enter, Escape, Arrow keys
- **Screen Reader Support**: VoiceOver, NVDA, JAWS tested
- **High Contrast Mode**: Enhanced visibility option
- **Reduced Motion**: Respects prefers-reduced-motion
- **Text Scaling**: Four size options up to extra-large
- **Focus Indicators**: Visible 4px ring on focus

---

## Educational Use Cases

### Speech Pathology Education

**Learning Objectives:**
1. Understand AAC system components
2. Compare high-tech vs low-tech AAC
3. Learn vocabulary organisation principles
4. Practice customisation for individual needs
5. Explore feature matching concepts

**Classroom Activities:**
- Create profiles for case study clients
- Build custom vocabulary sets
- Compare grid sizes for different users
- Analyse usage analytics patterns

### Clinical Training

**Competency Development:**
- AAC assessment fundamentals
- Vocabulary selection principles
- Feature matching process
- Family training techniques
- Progress monitoring methods

### Research Applications

**Potential Studies:**
- Grid size impact on communication rate
- Symbol recognition across age groups
- Vocabulary organisation effectiveness
- Touch target size requirements
- Colour coding benefits

---

## Research Applications

### Interface Design Studies

SpeakBoard can be used to research:

- Optimal grid configurations
- Symbol selection interfaces
- Phrase prediction methods
- Category organisation
- Colour and contrast effects

### Usability Testing

Built-in analytics support:
- Button press frequency
- Category usage patterns
- Session duration metrics
- Error pattern analysis

### Prototype Platform

Extend SpeakBoard to test:
- New input methods (scanning, eye gaze)
- Alternative symbol systems
- AI-powered predictions
- Voice input integration

---

## Roadmap

### Version 1.1 (Q2 2024)
- [ ] Service Worker for full offline support
- [ ] IndexedDB for larger storage
- [ ] Additional language support
- [ ] Symbol library integration

### Version 1.2 (Q3 2024)
- [ ] Scanning input method
- [ ] Switch access support
- [ ] Voice recording for custom audio
- [ ] Predictive text suggestions

### Version 2.0 (Q4 2024)
- [ ] Cloud sync (optional)
- [ ] Multi-device support
- [ ] Vocabulary sharing
- [ ] Institution management

### Future Considerations
- Symbol libraries (PCS, SymbolStix, ARASAAC)
- Multiple language vocabularies
- Eye gaze integration
- AI-powered phrase prediction
- Social media integration

---

## Contributing

We welcome contributions from:
- Speech-language pathologists
- Accessibility specialists
- React developers
- UX/UI designers
- Educators and researchers

### How to Contribute

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### Code Standards

- TypeScript strict mode
- Accessibility testing required
- Component documentation
- Unit test coverage

---

## Acknowledgments

### Inspirations

- [Proloquo2Go](https://www.assistiveware.com/products/proloquo2go) by AssistiveWare
- [TD Snap](https://www.tobiidynavox.com/pages/td-snap) by Tobii Dynavox
- [TouchChat](https://touchchatapp.com/) by PRC-Saltillo
- [LAMP Words for Life](https://aacapps.com/lamp/) by PRC-Saltillo
- [CoughDrop](https://www.coughdrop.com/) - Open source AAC

### Resources

- [AAC Institute](https://aacinstitute.org/)
- [ISAAC](https://isaac-online.org/) - International Society for AAC
- [PrAACtical AAC](https://praacticalaac.org/)
- [AssistiveWare Core Word Classroom](https://www.assistiveware.com/learn-aac)

### Standards

- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/)
- [Section 508](https://www.section508.gov/)

---

## License

This project is provided for educational and research purposes.

**Important**: This is NOT a certified medical device.

---

## Contact

For questions about educational or research use:
- Open a GitHub issue
- Contact your institution's AAC specialist

---

<div align="center">

**SpeakBoard AAC**

*Empowering communication through technology*

Made with ❤️ for the AAC community

</div>

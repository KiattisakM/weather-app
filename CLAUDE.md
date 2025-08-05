# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Cursor AI website clone project focused on creating a precise design system implementation. The repository contains a comprehensive design specification in `design.json` that defines the exact styling, colors, and component rules for building a modern AI editor landing page.

## Key Architecture

The project is centered around a detailed design system (version 2.0.0) that includes:

- **Color Palette**: Extensive gradient definitions and solid color mappings for dark theme UI
- **Element-Specific Styling**: Precise CSS rules for every component with explicit DO/DO_NOT instructions
- **Component System**: Pre-defined styling for navigation, hero sections, feature cards, code editors, testimonials, and footers
- **Layout Rules**: Container sizing, spacing, grid configurations, and responsive breakpoints
- **Animation Specifications**: Hover states and transitions for interactive elements

## Design System Rules

The `design.json` file contains critical styling constraints:

### Key Color Scheme
- Primary background: `#000000` (solid black, no gradients)
- Text hierarchy: `#FFFFFF` (primary), `#A1A1AA` (secondary), `#6B7280` (muted)
- Hero gradient: 5-stop gradient from purple to blue via pink, orange, and green
- Glass morphism: Transparent overlays with backdrop blur effects

### Component Styling Guidelines
- **Navigation**: Semi-transparent black with blur, no gradients
- **Cards**: Glass morphism with `rgba(255, 255, 255, 0.02)` backgrounds and backdrop blur
- **Buttons**: White primary buttons, transparent secondary with glass effect
- **Code Editor**: Dark theme (`#1E1E1E`) with syntax highlighting colors defined
- **Icons**: Gradient backgrounds on icon containers, not the icons themselves

### Critical Restrictions
- No gradients on main page background
- No drop shadows on any elements
- No solid colors on card backgrounds
- No gradients on text elements (except icon backgrounds)
- Always use backdrop blur on transparent elements

## Development Workflow

Since this appears to be a design specification repository, development should focus on:

1. **Implementation**: Convert design.json specifications into actual HTML/CSS/JS components
2. **Validation**: Ensure all styling matches the exact specifications in design.json
3. **Responsive Design**: Implement using the defined breakpoints (640px, 768px, 1024px, 1280px)
4. **Accessibility**: Maintain the specified contrast ratios and focus states

## File Structure

- `design.json`: Complete design system specification (primary reference document)
- `.claude/settings.local.json`: Claude Code permissions configuration

When implementing components, always reference the `design.json` file for exact styling specifications and respect the DO_NOT restrictions to maintain design consistency.
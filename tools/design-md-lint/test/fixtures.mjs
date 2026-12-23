export const DEFAULT_FM = `version: alpha
name: Demo Design Analysis
description: "A compact demo system used by tests."
analyzedBy: getdesign.md
license: "getdesign.md License - https://getdesign.md/license"
colors:
  primary: "#112233"
  canvas: "#ffffff"
  overlay: "rgba(0,0,0,0.5)"
typography:
  body:
    fontFamily: Demo Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
rounded:
  md: 10px
spacing:
  md: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"`;

export const FILLER = 'Demo is a compact design system used to exercise the linter with realistic markdown content. '.repeat(9);

export const DEFAULT_BODY = `# Demo Inspired Design System

## Overview

${FILLER}

## Colors

- Primary \`#112233\` and canvas \`#ffffff\`.

## Typography

Body text runs at 16px.

## Layout

Eight-point spacing grid.

## Elevation & Depth

Flat surfaces with a single hairline border.

## Shapes

Rounded corners use the md radius.

## Components

Buttons are ink pills with a 10px radius.

## Do's and Don'ts

- Do keep the palette restrained.
- Don't introduce new accent colors.
`;

export function makeSource({ fm = DEFAULT_FM, body = DEFAULT_BODY } = {}) {
  return `---\n${fm}\n---\n${body}`;
}

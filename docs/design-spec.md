# VInsure Design Specification

## Project Overview

Build a premium rural health insurance landing page focused on trust, family protection, affordability, and accessibility.

The design should feel modern, professional, trustworthy, and conversion-focused.

Reference inspirations:

* PolicyBazaar
* ACKO
* Ditto Insurance
* Google Health
* Stripe Landing Pages

---

# Global Design Rules

## Layout

* Maximum container width: 1280px
* Center aligned content
* Mobile-first responsive design
* Consistent section spacing
* Clean visual hierarchy
* No cluttered layouts

## Container

```css
max-width: 1280px;
margin: 0 auto;
padding-left: 24px;
padding-right: 24px;
```

---

# Color System

## Primary Color

```css
#102A56
```

Deep Insurance Blue

Used for:

* Header
* Footer
* CTA sections
* Important buttons

---

## Secondary Color

```css
#F5B942
```

Warm Gold

Used for:

* Highlights
* Badges
* Accent elements
* CTA emphasis

---

## Background Colors

```css
#F7F9FC
#FFFFFF
```

---

## Text Colors

Heading:

```css
#1F2937
```

Body:

```css
#4B5563
```

Muted:

```css
#6B7280
```

---

# Typography

## Font Family

Primary:

```text
Inter
```

Fallback:

```text
Plus Jakarta Sans
```

---

## Heading Scale

Hero Title

```css
48px
font-weight: 700
line-height: 1.1
```

Section Title

```css
36px
font-weight: 600
```

Card Title

```css
20px
font-weight: 600
```

Body

```css
16px
font-weight: 400
```

Small Text

```css
14px
font-weight: 400
```

Badge

```css
12px
font-weight: 500
text-transform: uppercase
```

---

# Spacing System

Use only:

```text
8
16
24
32
48
64
80
96
```

Section Padding

```css
padding-top: 96px;
padding-bottom: 96px;
```

Card Padding

```css
padding: 24px;
```

Hero Padding

```css
padding: 40px;
```

---

# Border Radius

Cards

```css
24px
```

Buttons

```css
16px
```

Inputs

```css
12px
```

---

# Shadows

Primary Card Shadow

```css
0 10px 30px rgba(0,0,0,0.08)
```

Hover Shadow

```css
0 20px 40px rgba(0,0,0,0.12)
```

Avoid visible borders wherever possible.

Use shadows instead.

---
# Background Decorations 
Use subtle background decorations throughout sections.
Keep opacity below 10%.
Use SVG patterns and abstract medical-themed illustrations.

# Page Structure

## Header

Components:

* Logo
* Navigation Menu
* CTA Button

Navigation:

* Home
* About
* Plans
* Benefits
* Testimonials
* Contact

Behavior:

* Sticky on scroll
* White background
* Soft shadow on scroll

---

# Section 1: Hero Carousel

Purpose:

Introduce health insurance plans and build trust.

Layout:

Left Side:

* Badge
* Headline
* Description
* CTA Button
* Secondary CTA

Right Side:

* Family image

Card Style:

* Large rounded card
* White background
* Soft shadow

Carousel:

* Auto rotate every 5 seconds
* Navigation dots

Slides:

1. Rural Health Insurance
2. Family Health Protection
3. Affordable Medical Coverage

Hero carousel should include pagination dots below the card.
---

# Section 2: Insurance Highlights

Heading:

Built Around Real Family Needs

Subheading:

Insurance solutions designed specifically for rural and semi-urban families.

Layout:

3 Cards

Each card contains:

* Icon
* Title
* Description
* Learn More Button

Card Examples:

* Tailored Health Insurance
* Term and Family Plans
* Guidance and Assistance

---

# Section 3: Benefits Section

Heading:

Guidance That Feels Clear Before It Feels Urgent

Layout:

2 x 2 Grid

Cards:

1. Rural Market Expertise
2. Affordable Solutions
3. Dedicated Assistance
4. Claim Support

Each Card:

* Icon
* Title
* Description

---

# Section 4: Coverage Section

Background:

Deep Blue

Heading:

Complete Health Insurance Support

Subheading:

Everything you need to secure your family's future.

Layout:

6 Cards

Grid:

Desktop: 3 Columns

Tablet: 2 Columns

Mobile: 1 Column

Cards:

* Health Insurance
* Accident Coverage
* Family Protection
* Cashless Hospital Access
* Senior Citizen Plans
* Preventive Health Support

Cards should appear floating above the background.
Avoid borders.
Use layered shadows.
---

# Section 5: Process Section

Heading:

Simple Steps To Stay Protected

Layout:

Step Cards followed by Timeline

Steps:

Step 1

Choose a Plan

Step 2

Submit Details

Step 3

Get Coverage

Timeline:

1 → 2 → 3

Include directional arrows.

---

# Section 6: Testimonial Section

Heading:

Trusted By Families Across Rural India

Layout:

Carousel

Card Elements:

* Customer Image
* Customer Name
* Designation
* Review
* 5 Star Rating

Carousel Features:

* Auto Slide
* Navigation Dots

Testimonial cards must include avatar, star rating, customer name, and designation.
---

# Section 7: Quote Form

Purpose:

Lead Generation

Background:

Deep Blue

Title:

Get A Free Quote Now

Fields:

* Full Name
* Email
* Mobile Number

Checkbox:

I agree to be contacted regarding insurance plans.

CTA:

Get A Free Quote Now

Button Style:

Gold Background

Dark Text

Hover Animation

Primary CTA should have subtle glow animation.
---

# Section 8: Footer

Background:

Deep Blue

Columns:

Column 1

Company Information

Column 2

Quick Links

* Home
* About
* Plans
* Contact

Column 3

Contact Details

* Phone
* Email
* Address

Column 4

Social Media

* Facebook
* Instagram
* LinkedIn
* YouTube

Bottom Bar

* Copyright
* Privacy Policy
* Terms & Conditions

---

# Animation Rules

Use Framer Motion.

Hero

* Fade Up

Cards

* Stagger Animation

Buttons

* Scale on Hover

Testimonials

* Auto Carousel

Page Sections

* Reveal on Scroll

---

# Accessibility

* WCAG compliant
* Keyboard navigation
* Proper heading hierarchy
* Alt text for all images
* Focus states visible

---

# Performance

Target Lighthouse Score:

90+

Requirements:

* Lazy load images
* Optimized assets
* Reusable components
* Clean React architecture
* TypeScript support

---

# Technical Stack

* React
* TypeScript
* Tailwind CSS
* Framer Motion
* React Icons
* SwiperJS for carousels



Build all sections as reusable components.

Avoid hardcoded styles.

Use Tailwind utility classes only.

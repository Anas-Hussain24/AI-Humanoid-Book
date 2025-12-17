# Quickstart Guide: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-book
**Date**: 2025-12-11

## Overview

This guide provides instructions for setting up, developing, and deploying the Physical AI & Humanoid Robotics book website using Docusaurus v3 with TypeScript and Tailwind CSS.

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Git
- Basic knowledge of Markdown and TypeScript

## Setup Instructions

### 1. Clone and Initialize the Repository

```bash
# Clone the repository
git clone <repository-url>
cd <repository-name>

# Navigate to the website directory
cd website
```

### 2. Install Dependencies

```bash
# Install Docusaurus and dependencies
npm install

# Install Tailwind CSS dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Configure Docusaurus

The project includes the following configuration files:

- `docusaurus.config.js` - Main Docusaurus configuration
- `sidebars.js` - Navigation structure
- `tailwind.config.js` - Tailwind CSS configuration

### 4. Run the Development Server

```bash
npm run start
```

This will start the development server at `http://localhost:3000` with hot reloading enabled.

## Project Structure

```
website/
├── docs/                   # Markdown content files
│   ├── module-1/           # Module 1 chapters
│   │   ├── chapter-1.md
│   │   ├── chapter-2.md
│   │   ├── chapter-3.md
│   │   └── chapter-4.md
│   └── module-2/           # Module 2 chapters
│       ├── chapter-5.md
│       ├── chapter-6.md
│       ├── chapter-7.md
│       └── chapter-8.md
├── src/                    # Custom React components
│   ├── components/         # Reusable components
│   ├── pages/              # Custom pages
│   │   └── index.js        # Landing page
│   └── css/                # Custom styles
│       └── custom.css
├── static/                 # Static assets
│   └── img/                # Images
├── docusaurus.config.js    # Docusaurus configuration
├── sidebars.js            # Navigation configuration
├── package.json           # Project dependencies
├── tailwind.config.js     # Tailwind CSS configuration
└── postcss.config.js      # PostCSS configuration
```

## Creating New Content

### Adding a New Chapter

1. Create a new markdown file in the appropriate module directory:

```bash
# For example, to add a new chapter to Module 1
touch docs/module-1/chapter-5.md
```

2. Follow the constitution template for chapter structure:

```markdown
---
title: "Chapter Title"
description: "Brief description for SEO"
sidebar_position: 5
keywords: ["robotics", "ROS 2", "simulation"]
---

# Chapter Title

## Learning Objectives
- Measurable outcome 1
- Measurable outcome 2
- Measurable outcome 3

## Introduction
[Context and motivation]

## [Core Concept Sections]
[Main content with examples]

## Conclusion
[Summary and key takeaways]

## References
[8-12 peer-reviewed sources]
```

3. Update `sidebars.js` to include the new chapter in the navigation.

### Adding Code Examples

Code examples must follow the constitution requirements:

```python
# Language specification REQUIRED
# Dependencies with versions
# Requires: numpy>=1.24.0, rclpy>=3.0.0

def example_function():
    """
    Docstring explaining purpose.

    Returns:
        Description of return value
    """
    # Comments explain WHY, not WHAT
    pass
```

## Configuration

### Docusaurus Configuration (`docusaurus.config.js`)

Key configuration options include:

- Site metadata (title, tagline, URL)
- Theme settings (dark mode, search)
- Plugin configurations (docs, blog, sitemap)
- Custom fields specific to the book project

### Tailwind CSS Configuration (`tailwind.config.js`)

The configuration includes:

- AI-inspired color palette
- Dark mode optimized colors
- Responsive breakpoints
- Typography settings

## Building and Deployment

### Build for Production

```bash
npm run build
```

This creates a static build in the `build/` directory.

### Serve Production Build Locally

```bash
npm run serve
```

### Deployment

The site can be deployed to any static hosting service (GitHub Pages, Vercel, Netlify, etc.).

## Development Workflow

### Content Creation Process

1. Create chapter following the template
2. Write content with proper learning objectives
3. Add 3-5 code examples with dependencies
4. Include 8-12 peer-reviewed references
5. Write a conclusion with key takeaways
6. Test that all code examples work
7. Verify word count (3,000-5,000 words)
8. Run quality gates checklist

### Quality Gates Checklist

Before merging content, ensure:

- [ ] Word count: 3,000-5,000 words
- [ ] Learning objectives clear
- [ ] 3-5 code examples included
- [ ] All code tested and functional
- [ ] 8-12 peer-reviewed references
- [ ] Conclusion present
- [ ] Consistent terminology
- [ ] Appropriate tone maintained
- [ ] Template followed
- [ ] Frontmatter complete
- [ ] Code blocks labeled
- [ ] Headers hierarchical
- [ ] References formatted correctly
- [ ] No placeholder text

## Troubleshooting

### Common Issues

**Build fails with syntax errors:**
- Check that all markdown files have proper frontmatter
- Ensure all code blocks have specified languages

**Search not working:**
- Verify Algolia configuration in `docusaurus.config.js`
- Check that indexing is properly configured

**Dark mode not working:**
- Confirm Tailwind CSS configuration includes dark mode
- Check that components use proper dark mode classes

### Performance Optimization

- Optimize images before adding to `static/img/`
- Use code splitting for large components
- Implement proper lazy loading for images and components
- Minimize bundle size by using tree-shaking
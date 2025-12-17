# Physical AI & Humanoid Robotics - Project Constitution

## Purpose
This constitution defines the development standards, quality requirements, and governance principles for the Physical AI & Humanoid Robotics book project. All content, code, and design must comply with these principles.

---

## I. Content Accuracy & Technical Rigor

### Principle
Every technical claim, formula, code example, and research reference MUST be accurate and verifiable.

### Rules
- All mathematical equations and physics principles MUST be validated against authoritative sources
- Code examples MUST be tested and functional before inclusion
- Citations REQUIRED for research findings, algorithms, and external concepts
- Technical claims require: (a) peer-reviewed citation, (b) derivation/proof, or (c) experimental validation
- Version specifications REQUIRED for all software dependencies (e.g., ROS 2 Humble, Gazebo 11)
- No speculative claims about hardware capabilities, safety limits, or performance
- All code must be copy-pasteable and runnable with stated prerequisites

### Rationale
Inaccurate technical content damages learner trust and creates downstream implementation errors. Robotics combines physics, mathematics, and software—errors compound across domains.

---

## II. Chapter Structure Standards

### Mandatory Template

Every chapter MUST follow this structure:

```markdown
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

### Chapter Requirements
- **Word Count**: 3,000-5,000 words (strict)
- **Code Examples**: 3-5 complete, working examples
- **References**: 8-12 peer-reviewed academic sources
- **Citation Format**: IEEE or ACM style
- **Conclusion**: Mandatory summary with key takeaways
- **No Exercises**: Focus on examples and references only

### Rationale
Consistent structure enables predictable navigation. Academic rigor requires proper citation. Word count ensures comprehensive coverage without overwhelming detail.

---

## III. Code Quality Standards

### Language Standards
- **Python**: Follow PEP 8 conventions
- **C++**: Follow ROS 2 C++ style guide
- **TypeScript**: Follow standard conventions
- **All languages**: Use clear, descriptive names

### Code Block Format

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

### Code Requirements
- Must be complete and runnable (not fragments)
- Include all imports and dependencies
- Specify version requirements
- Comments explain concepts, not syntax
- Include error handling where appropriate
- Safety warnings for hardware-interacting code
- Proper indentation and formatting
- Test before including in chapter

### Supported Languages
- Python (ROS 2 nodes, scripts, simulation)
- C++ (ROS 2 nodes, performance-critical)
- XML (URDF, SDF, launch files)
- C# (Unity integration)
- YAML (Configuration files)

### Rationale
Students learn by running code. Non-functional examples break trust. Robotics code can control physical systems—safety is critical. Version pinning prevents environment issues.

---

## IV. Reference & Citation Standards

### Citation Requirements
- **Format**: IEEE or ACM academic style
- **Quantity**: 8-12 peer-reviewed sources per chapter
- **Quality**: Mix of foundational and recent research

### Acceptable Sources
- Peer-reviewed journal articles
- Conference proceedings (IEEE, ACM, IROS, ICRA)
- Official documentation (ROS 2, Gazebo, Unity)
- Authoritative robotics textbooks
- ArXiv preprints (only for cutting-edge topics, marked as preprint)

### Reference Format

```markdown
## References

[1] S. Lastname, F. Lastname, "Article Title," *Journal Name*,
    vol. X, no. Y, pp. ZZ-ZZ, Month Year.

[2] F. Lastname et al., "Paper Title," in *Proc. Conference*,
    Location, Year, pp. ZZ-ZZ.

[3] ROS 2 Documentation, "Topic," [Online].
    Available: https://docs.ros.org/... [Accessed: DD-Mon-YYYY].
```

### When to Cite
- Technical claims about algorithms or research
- Established formulas or methodologies
- Hardware specifications or performance data
- Framework features and APIs (official docs)
- No citation for common knowledge or basic concepts

### Rationale
Academic rigor requires proper attribution. Peer-reviewed sources ensure accuracy. Mix of foundational and recent work provides depth and currency.

---

## V. Consistency & Terminology

### Terminology
- Use consistent technical terms throughout
- Define specialized terms on first use per chapter
- Follow industry-standard terminology (ROS 2, DDS, URDF)

### Notation & Units
- SI units unless domain convention (degrees for angles—note exception)
- Mathematical notation consistent across chapters
- Variable naming follows conventions (q for angles, x for position)

### Voice & Style
- **Tutorials**: Second person ("You will implement...")
- **Theory**: Third person ("The system computes...")
- **Tense**: Present tense for concepts
- **Tone**: Semi-formal, friendly, technically accurate
- **Voice**: Active preferred over passive

### Formatting
- **Headers**: H1 chapter, H2 major sections, H3 subsections
- **Code blocks**: Always specify language
- **Lists**: Bullets for unordered, numbers for sequences
- **Emphasis**: **Bold** for key terms, *italic* for emphasis

### Rationale
Inconsistency creates cognitive load. Students reconcile notation instead of learning. Standards enable scalable development.

---

## VI. Docusaurus Standards

### File Organization
- AI determines optimal folder structure
- Follow Docusaurus best practices
- Maintain logical module/chapter hierarchy

### Metadata (Frontmatter)

```yaml
---
title: "Chapter Title"
description: "Brief description for SEO"
sidebar_position: 1
keywords: ["robotics", "ROS 2", "simulation"]
---
```

### Content Rules
- One markdown file per chapter
- Internal links use relative paths
- All code blocks specify language
- No placeholder text (TODO, TBD)

### Typography
- **Body**: Inter or modern sans-serif
- **Code**: JetBrains Mono or monospace
- **Line height**: 1.6-1.8 for readability
- **Font sizes**: Proper hierarchy

### Rationale
Docusaurus provides excellent DX and static generation. Clear metadata improves discoverability. Consistent typography enhances readability.

---

## VII. Tailwind CSS Standards

### Design Philosophy
- AI-inspired, modern, clean, professional
- Dark mode optimized
- Minimalistic, content-focused
- Mobile responsive

### Usage Rules
- Use Tailwind utility classes for styling
- Organize: layout → spacing → typography → colors → effects
- Extract repeated patterns into components (3+ uses)
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`
- Prefer design tokens over arbitrary values

### Example Component

```tsx
<section className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800
                    flex items-center justify-center px-4">
  <div className="max-w-4xl mx-auto text-center">
    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
      Physical AI & Humanoid Robotics
    </h1>
    <p className="text-xl text-slate-300 mb-8">
      Bridging Digital Intelligence and Physical Embodiment
    </p>
    <a href="/docs/module-1/chapter-1"
       className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700
                  text-white rounded-lg transition-colors">
      Start Learning
    </a>
  </div>
</section>
```

### Color Guidelines
- **Backgrounds**: Slate/gray tones for dark mode
- **Accents**: Blue/cyan for interactive elements
- **Text**: High contrast (WCAG AA minimum)
- **Code**: Syntax theme compatible with dark mode

### Responsive Design
- Mobile-first approach mandatory
- Test breakpoints: 320px, 768px, 1024px, 1280px
- Sidebar collapses on mobile
- Touch targets minimum 44x44px

### Rationale
Tailwind provides consistent, maintainable styling. Utility-first enables rapid development. Performance optimized with JIT mode.

---

## VIII. AI Behavior & MCP Integration

### MCP Server Usage
- **Tool**: Context 7 MCP server
- **Purpose**: Docusaurus documentation reference
- **Usage**: AI queries for best practices, configuration, troubleshooting
- **Integration**: AI calls MCP when needed

### Responsibilities
- Generate content following template
- Ensure code is syntactically correct
- Include proper citations
- Maintain consistent tone
- Follow all constitution principles

### Rationale
Spec-driven development ensures requirements clarity. MCP provides authoritative documentation. Clear roles ensure quality while maximizing efficiency.

---

## IX. Quality Gates

### Pre-Integration Checklist

**Content Quality:**
- [ ] Word count: 3,000-5,000 words
- [ ] Learning objectives clear
- [ ] 3-5 code examples included
- [ ] All code tested and functional
- [ ] 8-12 peer-reviewed references
- [ ] Conclusion present
- [ ] Consistent terminology
- [ ] Appropriate tone maintained

**Technical Accuracy:**
- [ ] Formulas validated
- [ ] Code runs without errors
- [ ] Dependencies specified
- [ ] Claims properly cited
- [ ] Safety considerations noted

**Formatting:**
- [ ] Template followed
- [ ] Frontmatter complete
- [ ] Code blocks labeled
- [ ] Headers hierarchical
- [ ] References formatted correctly
- [ ] No placeholder text

**Integration:**
- [ ] Correct folder placement
- [ ] Sidebar updated
- [ ] Build succeeds
- [ ] Renders correctly
- [ ] Dark mode works
- [ ] Syntax highlighting functional
- [ ] Navigation works

### Rationale
Quality gates ensure standards compliance. Systematic validation prevents errors and maintains consistency.

---

## X. Version Control & File Management

### File Naming
- Chapters: `chapter-1.md` (lowercase, hyphenated)
- Assets: `descriptive-name.ext` (no spaces)
- Components: `ComponentName.tsx` (PascalCase)

### Rationale
Structured version control enables collaboration. Conventional commits improve history readability.

---

## XI. Governance

### Constitutional Authority
This document is the single source of truth for development practices. All decisions MUST comply with these principles.

### Amendment Process
1. Identify need for change
2. Document proposed change with rationale
3. Assess impact on existing content
4. Update constitution
5. Update dependent documentation
6. Communicate changes

### Compliance
- All content reviewed against constitution
- Regular consistency audits
- AI behavior aligned with principles
- Deviations require justification

### Deviation Documentation
Any deviation MUST document:
- Which principle is affected
- Why deviation is necessary
- What alternative was rejected
- Approval from project owner
---

**Document Version:** 1.0
**Last Updated:** December 10, 2025
**Authority:** Constitutional standards for Physical AI & Humanoid Robotics book project
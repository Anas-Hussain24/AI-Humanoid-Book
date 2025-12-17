# Data Model: Physical AI & Humanoid Robotics Book

**Feature**: 001-physical-ai-book
**Date**: 2025-12-11

## Overview

Since this is a static documentation site using Docusaurus, the data model is primarily based on the file structure and metadata defined in the markdown files. There is no traditional database schema, but rather a content organization model.

## Content Entities

### Book Module
**Description**: Represents a major section of the book containing 4 chapters
- **name**: String (required) - Module name (e.g., "The Robotic Nervous System (ROS 2)")
- **description**: String (required) - Brief description of the module focus
- **position**: Integer (required) - Order in the book (1 or 2)
- **chapters**: Array of BookChapter entities (exactly 4)

### Book Chapter
**Description**: Represents an individual chapter with specific learning outcomes, content, code examples, and references
- **title**: String (required) - Chapter title
- **position**: Integer (required) - Order within the module (1-4)
- **module**: String (required) - Reference to parent module
- **learningObjectives**: Array of String (required, 3 items) - Measurable learning outcomes
- **wordCount**: Integer (required) - Must be between 3,000-5,000
- **introduction**: String (required) - Chapter introduction content
- **content**: String (required) - Main chapter content with examples
- **conclusion**: String (required) - Chapter summary and key takeaways
- **references**: Array of Reference (required, 8-12 items) - Academic citations
- **codeExamples**: Array of CodeExample (required, 3-5 items) - Working code examples
- **frontmatter**: Object (required) - Docusaurus metadata including title, description, sidebar_position, keywords

### Reference
**Description**: Academic citation in IEEE or ACM format
- **id**: String (required) - Unique identifier for the reference
- **type**: String (required) - Type of source (journal, conference, documentation, textbook, preprint)
- **citation**: String (required) - Properly formatted citation in IEEE or ACM style
- **accessedDate**: Date (required for online sources) - Date when online resource was accessed
- **url**: String (optional) - URL for online resources

### CodeExample
**Description**: Working code example with dependencies and language specification
- **title**: String (required) - Brief title of the example
- **language**: String (required) - Language identifier (python, cpp, xml, csharp, yaml)
- **code**: String (required) - Complete, runnable code
- **dependencies**: Array of String (required) - Required dependencies with versions
- **description**: String (required) - Explanation of what the example demonstrates
- **fileName**: String (optional) - Suggested filename for the example

### Navigation Structure
**Description**: Hierarchical organization of the book content
- **root**: Object - Main navigation structure
- **modules**: Array of ModuleNavigation objects (exactly 2)
- **currentChapter**: String (optional) - Currently selected chapter
- **previousChapter**: String (optional) - Previous chapter in sequence
- **nextChapter**: String (optional) - Next chapter in sequence

### ModuleNavigation
**Description**: Navigation information for a specific module
- **moduleId**: String (required) - Reference to the module
- **moduleName**: String (required) - Display name of the module
- **chapters**: Array of ChapterNavigation objects (exactly 4)
- **position**: Integer (required) - Module position in the book

### ChapterNavigation
**Description**: Navigation information for a specific chapter
- **chapterId**: String (required) - Reference to the chapter
- **chapterTitle**: String (required) - Display title of the chapter
- **path**: String (required) - Relative path to the chapter file
- **position**: Integer (required) - Chapter position within the module

## Validation Rules

### Book Module Validation
- Must have exactly 2 modules in the book
- Module names must match specification: "The Robotic Nervous System (ROS 2)" and "The Digital Twin (Gazebo & Unity)"
- Each module must contain exactly 4 chapters

### Book Chapter Validation
- Title must be non-empty
- Word count must be between 3,000 and 5,000 words
- Must have exactly 3 learning objectives
- Must include introduction, content, and conclusion sections
- Must have between 8 and 12 references
- Must include between 3 and 5 code examples
- Frontmatter must include required Docusaurus fields

### Reference Validation
- Citation must follow IEEE or ACM format
- Must include all required fields based on source type
- URL required for online sources
- Accessed date required for online sources

### CodeExample Validation
- Code must be complete and runnable
- Language must be one of: python, cpp, xml, csharp, yaml
- Dependencies must specify versions
- Description must explain the example's purpose

## State Transitions

Since this is a static content site, there are no traditional state transitions. However, content moves through the following lifecycle:

1. **Draft**: Content is being created and edited
2. **Review**: Content is under review for technical accuracy and constitution compliance
3. **Approved**: Content has passed all quality gates and is ready for publication
4. **Published**: Content is live on the website
5. **Updated**: Content has been modified based on feedback (returns to Review state)

## Relationships

- Book Module 1..2 contains 4 Book Chapter (1..4)
- Book Chapter 1..8 has 8..12 Reference (8..12)
- Book Chapter 1..8 includes 3..5 CodeExample (3..5)
- Navigation Structure 1 has 2 ModuleNavigation (2)
- ModuleNavigation 2 has 4 ChapterNavigation (8 total)
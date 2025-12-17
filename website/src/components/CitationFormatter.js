import React from 'react';

const CitationFormatter = ({ citation, format = 'ieee' }) => {
  // This component formats citations according to academic standards
  // For now, we'll implement a basic IEEE format, but this can be expanded
  // to support other formats like ACM, APA, etc.

  const formatCitation = (citation, format) => {
    switch (format) {
      case 'ieee':
        return formatIEEE(citation);
      case 'acm':
        return formatACM(citation);
      default:
        return formatIEEE(citation);
    }
  };

  const formatIEEE = (citation) => {
    // IEEE format: [1] A. Author, "Title of paper," Abbrev. Title of Periodical, vol. X, no. Y, pp. Z-Z, Month Year.
    const {
      id,
      authors = [],
      title = '',
      journal = '',
      volume = '',
      issue = '',
      pages = '',
      year = '',
      month = '',
      doi = '',
      url = ''
    } = citation;

    let formatted = `[${id}] `;

    // Format authors
    if (authors && authors.length > 0) {
      if (authors.length === 1) {
        formatted += `${formatAuthor(authors[0])}, `;
      } else if (authors.length === 2) {
        formatted += `${formatAuthor(authors[0])} and ${formatAuthor(authors[1])}, `;
      } else {
        formatted += `${formatAuthor(authors[0])} et al., `;
      }
    }

    // Add title
    if (title) {
      formatted += `"${title}," `;
    }

    // Add journal/conference info
    if (journal) {
      formatted += `${journal}, `;
    }

    // Add volume, issue, pages
    if (volume) {
      formatted += `vol. ${volume}, `;
    }
    if (issue) {
      formatted += `no. ${issue}, `;
    }
    if (pages) {
      formatted += `pp. ${pages}, `;
    }

    // Add date
    if (month && year) {
      formatted += `${month} ${year}.`;
    } else if (year) {
      formatted += `${year}.`;
    }

    // Add DOI or URL if available
    if (doi) {
      formatted += ` doi: ${doi}.`;
    } else if (url) {
      formatted += ` [Online]. Available: ${url}`;
    }

    return formatted;
  };

  const formatACM = (citation) => {
    // ACM format: Lastname, F. Year. Title of paper. In Proceedings of Conference Name (Location), pages.
    const {
      id,
      authors = [],
      title = '',
      conference = '',
      location = '',
      pages = '',
      year = '',
      month = '',
      doi = '',
      url = ''
    } = citation;

    let formatted = '';

    // Format authors
    if (authors && authors.length > 0) {
      formatted += `${formatAuthorLastName(authors[0])}, ${getInitials(authors[0])}. `;
    }

    // Add year
    if (year) {
      formatted += `${year}. `;
    }

    // Add title
    if (title) {
      formatted += `${title}. `;
    }

    // Add conference info
    if (conference) {
      formatted += `In Proceedings of ${conference}`;
      if (location) {
        formatted += ` (${location})`;
      }
      formatted += `, `;
    }

    // Add pages
    if (pages) {
      formatted += `pages ${pages}. `;
    }

    // Add DOI or URL if available
    if (doi) {
      formatted += `DOI: ${doi}.`;
    } else if (url) {
      formatted += `Available from: ${url}`;
    }

    return formatted;
  };

  const formatAuthor = (author) => {
    // Format author as "A. Lastname"
    if (typeof author === 'string') {
      const parts = author.split(' ');
      if (parts.length >= 2) {
        const firstName = parts[0];
        const lastName = parts.slice(1).join(' ');
        return `${firstName.charAt(0)}. ${lastName}`;
      }
      return author;
    }
    return author;
  };

  const formatAuthorLastName = (author) => {
    // Get last name only
    if (typeof author === 'string') {
      const parts = author.split(' ');
      return parts[parts.length - 1];
    }
    return author;
  };

  const getInitials = (author) => {
    // Get initials
    if (typeof author === 'string') {
      const parts = author.split(' ');
      return parts.map(part => part.charAt(0)).join('');
    }
    return author;
  };

  return (
    <div className="citation-formatter">
      <div className="text-sm text-gray-700 dark:text-gray-300 font-mono leading-relaxed">
        {formatCitation(citation, format)}
      </div>
    </div>
  );
};

export default CitationFormatter;
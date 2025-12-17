import React, { useState, useEffect } from 'react';
import { usePrismTheme } from '@docusaurus/theme-common';

const CodeBlock = ({ children, className = '', language = '', ...props }) => {
  const [copied, setCopied] = useState(false);
  const prismTheme = usePrismTheme();

  const handleCopy = () => {
    navigator.clipboard.writeText(children.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Extract language from className if not provided
  const detectedLanguage = language || (className.match(/language-(\w+)/)?.[1] || '');

  return (
    <div className="relative group">
      {detectedLanguage && (
        <div className="text-xs font-semibold px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-t-md">
          {detectedLanguage.toUpperCase()}
        </div>
      )}
      <pre
        className={`p-4 rounded-b-md overflow-x-auto max-w-full ${className}`}
        style={{
          backgroundColor: prismTheme.plain.backgroundColor,
          color: prismTheme.plain.color
        }}
      >
        <code {...props} className={className}>
          {children}
        </code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        aria-label="Copy code to clipboard"
      >
        {copied ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default CodeBlock;
import { useState } from 'react';

export const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button className="btn btn-secondary" onClick={handleCopy}>
      {copied ? '✓ Скопировано' : 'Копировать'}
    </button>
  );
};
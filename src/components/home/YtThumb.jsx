import React, { useState } from 'react';

/**
 * YouTube thumbnail that asks for the 640px frame first and falls back to the
 * always-present 480px one. A missing size answers with a 120×90 grey stub
 * rather than an error, so the fallback checks the decoded width too.
 * Both sizes are 4:3 letterboxed; object-cover in a 16:9 box crops the bars.
 */
const YtThumb = ({ id, className = '', alt = '' }) => {
  const [src, setSrc] = useState(`https://img.youtube.com/vi/${id}/sddefault.jpg`);
  const fallback = () => setSrc(`https://img.youtube.com/vi/${id}/hqdefault.jpg`);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={fallback}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 120 && !src.includes('hqdefault')) fallback();
      }}
      className={className}
    />
  );
};

export default YtThumb;

import React, { useState } from 'react';

export function SmartImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  eager = false,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-ivory-100 ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="img-skeleton absolute inset-0 z-10 transition-opacity duration-500"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm scale-[1.02]'
        } ${className}`}
        {...rest}
      />
    </div>
  );
}

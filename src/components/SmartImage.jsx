import React, { useEffect, useRef, useState } from 'react';

export function SmartImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  eager = false,
  ...rest
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const isNaturalHeight = className.includes('h-auto');

  return (
    <div className={`relative overflow-hidden bg-white ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="img-skeleton absolute inset-0 z-10 transition-opacity duration-500"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`w-full transition-all duration-700 ${
          isNaturalHeight ? 'block h-auto' : 'h-full'
        } ${
          className.includes('object-contain') ? 'object-contain' : 'object-cover'
        } ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm scale-[1.02]'
        } ${className}`}
        {...rest}
      />
    </div>
  );
}

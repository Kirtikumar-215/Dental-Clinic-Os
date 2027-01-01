{
  "success": true,
  "status": 200,
  "statusText": "OK",
  "text": "const reduced = window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\nif (!reduced && \"IntersectionObserver\" in window) {\n  const reveal = new IntersectionObserver((entries, observer) => {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        entry.target.classList.add(\"revealed\");\n        observer.unobserve(entry.target);\n      }\n    });\n  }, { threshold: 0.12, rootMargin: \"0px 0px -32px 0px\" });\n  document.querySelectorAll(\"[data-reveal]\").forEach(el => {\n    el.classList.add(\"reveal\");\n    reveal.observe(el);\n  });\n} else {\n  document.querySelectorAll(\"[data-reveal]\").forEach(el => el.classList.add(\"revealed\"));\n}\n",
  "headers": {
    "accept-ranges": "bytes",
    "access-control-allow-origin": "*",
    "age": "489",
    "cache-control": "public, max-age=0, must-revalidate",
    "content-disposition": "inline; filename=\"motion.js\"",
    "content-length": "653",
    "content-type": "application/javascript; charset=utf-8",
    "date": "Fri, 01 Jan 2027 16:07:00 GMT",
    "etag": "\"966930e9ab4cf5f46381b1d0b43df3c6\"",
    "last-modified": "Fri, 01 Jan 2027 15:58:51 GMT",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
    "referrer-policy": "strict-origin-when-cross-origin",
    "server": "Vercel",
    "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "x-vercel-cache": "HIT",
    "x-vercel-id": "iad1::kd2qq-1798819620378-3ccd8d0e1f49"
  }
}
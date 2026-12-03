HEIC decoder: heic-to 1.6.7 (LGPL-3.0), including libheif/libde265.
Source and build instructions: https://github.com/hoppergee/heic-to/tree/v1.6.7
Pinned distribution: https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/csp/heic-to.js
Modifications: extracted the embedded worker to heic2any-worker.js, used a same-origin worker URL, and adapted the exported conversion API to the existing upload interface. The historical filenames are kept for compatibility.
See heic-to-LICENSE. The source and rebuild instructions are available from the upstream project.

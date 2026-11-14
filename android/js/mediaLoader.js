/* Bounded image loading shared by desktop and mobile. Failed loads remain retryable. */
window.GameMedia = {
  async load(url, timeoutMs = 8000, attempts = 2) {
    for (let attempt = 0; attempt < attempts; attempt++) {
      const image = await new Promise(resolve => {
        const img = new Image();
        let finished = false;
        const finish = value => {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          img.onload = img.onerror = null;
          if (!value) img.src = '';
          resolve(value);
        };
        const timer = setTimeout(() => finish(null), timeoutMs);
        img.decoding = 'async';
        img.onload = async () => {
          try { if (img.decode) await img.decode(); } catch (_) {}
          finish(img.naturalWidth > 0 ? img : null);
        };
        img.onerror = () => finish(null);
        img.src = url;
      });
      if (image) return image;
    }
    return null;
  },
  async batch(urls, load, concurrency = 8) {
    const list = [...new Set((urls || []).filter(Boolean))];
    const failed = [];
    let index = 0;
    await Promise.all(Array.from({length: Math.min(concurrency, list.length)}, async () => {
      while (index < list.length) {
        const url = list[index++];
        try { if (!await load(url)) failed.push(url); } catch (_) { failed.push(url); }
      }
    }));
    return { total: list.length, failed };
  }
};

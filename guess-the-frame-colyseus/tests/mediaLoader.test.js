const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

async function run() {
  let requests = 0;
  class ImageStub {
    set src(value) {
      if (!value) return;
      requests++;
      if (value === 'stall') return;
      setTimeout(() => {
        if (value === 'good' || (value === 'retry' && requests > 1)) {
          this.naturalWidth = 100;
          this.onload?.();
        } else this.onerror?.();
      }, 0);
    }
    async decode() {}
  }
  const context = { window: {}, Image: ImageStub, setTimeout, clearTimeout };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../android/js/mediaLoader.js'), 'utf8'), context);
  const loader = context.window.GameMedia;
  assert(await loader.load('good', 50));
  requests = 0;
  assert(await loader.load('retry', 50));
  assert.equal(requests, 2);
  requests = 0;
  assert.equal(await loader.load('broken', 50), null);
  assert.equal(requests, 2);
  const start = Date.now();
  assert.equal(await loader.load('stall', 10), null);
  assert(Date.now() - start < 500, 'Stalled image has a bounded loading time');
  const result = await loader.batch(['good', 'broken', 'good'], url => loader.load(url, 50));
  assert.equal(result.total, 2);
  assert.equal(result.failed.length, 1);
  assert.equal(result.failed[0], 'broken');
  console.log('PASS image success, retry, permanent failure, timeout and batch failure reporting');
}
run().catch(error => { console.error(error); process.exitCode = 1; });

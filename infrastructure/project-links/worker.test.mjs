import assert from 'node:assert/strict';
import { handle } from './worker.mjs';
for (const app of ['liuren','liuyao','xliuren','cuelab','senlab','fate','senfate','med','methods','ocw']) {
  for (const base of ['fyapeng.com/'+app, app+'.fyapeng.com']) {
    for (const path of ['', '/', '/a/b?from=old&x=2']) {
      const r = handle(new Request('https://'+base+path));
      assert.equal(r.status,301);
      assert.equal(r.headers.get('Location'), 'https://'+(app==='senfate'?'fate':app)+'.sencium.org'+(path||'/'));
    }
  }
}
for (const path of ['/','/en/','/files/cv_en.pdf','/research/','/teaching/','/senfate/api/time','/liuren-test']) {
  assert.equal(handle(new Request('https://fyapeng.com'+path)), null);
}
for (const app of ['ume','wechat-editor','nber']) {
  const r = handle(new Request('https://fyapeng.com/'+app+'/'), Date.UTC(2026,11,17));
  assert.match(await r.text(), /localStorage/);
}

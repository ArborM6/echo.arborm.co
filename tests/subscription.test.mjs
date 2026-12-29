import { test } from 'node:test';
import assert from 'node:assert/strict';
import { translations } from '../src/i18n/locales.ts';

for (const [locale, text] of Object.entries(translations)) {
  test(`${locale} describes the shared monthly writing quota and independent trials`, () => {
    assert.match(text['sub.free_count'], /^30\b/);
    assert.match(text['sub.pro_count'], /^100\b/);
    assert.match(text['sub.trial'], /\b3\b/);
    assert.match(text['sub.desc_2'], /30.*100/);
    assert.match(text['sub.note'], /UTC/);
    assert.match(text['sub.note'], /默认关闭|預設關閉|off by default/);
    assert.match(text['faq.a3'], /30.*10.*3/);
    assert.match(text['faq.a3'], /独立|分開|separately/);
    assert.match(text['faq.a5'], /30.*3.*100.*UTC/);
    assert.match(text['faq.a2'], /自由诗.*押韵诗.*五行幽默诗|自由詩.*押韻詩.*五行幽默詩|free verse.*rhymed verse.*limerick/i);
    for (const key of Object.keys(translations.en).filter((key) => /^(sub|faq|nav)\./.test(key))) {
      assert.ok(text[key]?.trim(), `missing ${locale} ${key}`);
    }
  });
}

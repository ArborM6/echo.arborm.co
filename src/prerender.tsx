import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { App } from './App';
import { LanguageProvider, type Locale } from './i18n';
import { translations } from './i18n/locales';
import { confirmation, guideTopics, languages, locales, localizedPath, origin, publicPages, type PublicPage } from './site';

const metadata = {
  'zh-CN': {
    title: '回响 Echo · AI 拍照写诗与每日一诗',
    photoTitle: '拍照写诗指南，如何用照片生成诗歌？',
    descriptions: {
      '/': '回响 Echo 是阿博木开发的 AI 写诗 App。拍照或从相册选图，用照片生成诗歌，也可以开启每日一诗，在 iPhone 或安卓桌面读诗。支持免登录体验。',
      '/ai-poem': '第一次用 AI 写诗？在回响里从天气、节气或一张照片开始。读一读写同一座站台的白话诗和家书，了解怎么选文体、配图和诗笺。',
      '/photo-poem': '在回响里拍照写诗，三步用照片生成诗歌。对照雨天远景和近景的诗句，学会选图、保留原图作配图，处理照片超过 10 MB 的问题。',
      '/daily-poem': '把回响的每日一诗设在早上 7 点半。在 iPhone 或安卓桌面添加诗歌小组件，翻读最近十首诗，排查没有收到新诗或提醒的原因。',
      '/support': '联系回响支持团队，查找登录、找回密码、通知、订阅取消、订单号和账号删除的常见问题解答。',
      '/privacy': '了解回响如何使用和保存个人资料、作品和设备信息，以及如何管理授权、联系团队和行使数据权利。',
      '/terms': '查看回响的服务范围、账号规则、作品使用、Echo Pro 订阅及取消方式等用户协议条款。',
      '/delete-account': '在网页上申请删除回响账号。了解邮件确认、数据删除时间和单独取消 App Store 或 Google Play 订阅的步骤。',
    },
  },
  'zh-TW': {
    title: '回響 Echo · AI 拍照寫詩與每日一詩',
    photoTitle: '拍照寫詩指南，如何用照片生成詩歌？',
    descriptions: {
      '/': '回響 Echo 是阿博木開發的 AI 寫詩 App。拍照或從相簿選圖，用照片生成詩歌，也可以開啟每日一詩，在 iPhone 或 Android 主畫面讀詩。支援免登入體驗。',
      '/ai-poem': '第一次用 AI 寫詩？在回響裡從天氣、節氣或一張照片開始。讀一讀寫同一座月台的白話詩和家書，了解怎麼選文體、配圖和詩箋。',
      '/photo-poem': '在回響裡拍照寫詩，三步用照片生成詩歌。對照雨天遠景和近景的詩句，學會選圖、保留原圖作配圖，處理照片超過 10 MB 的問題。',
      '/daily-poem': '把回響的每日一詩設在早上 7 點半。在 iPhone 或 Android 主畫面加入詩歌小工具，翻讀最近十首詩，找出沒收到新詩或提醒的原因。',
      '/support': '聯絡回響支援團隊，查找登入、重設密碼、通知、取消訂閱、訂單編號和刪除帳號的常見問題解答。',
      '/privacy': '了解回響如何使用和保存個人資料、作品和裝置資訊，以及如何管理授權、聯絡團隊和行使資料權利。',
      '/terms': '查看回響的服務範圍、帳號規則、作品使用、Echo Pro 訂閱及取消方式等使用者協議條款。',
      '/delete-account': '在網頁上申請刪除回響帳號。了解電子郵件確認、資料刪除時間和另外取消 App Store 或 Google Play 訂閱的步驟。',
    },
  },
  en: {
    title: 'Echo · AI Poetry App for Photo Poems and Daily Poems',
    photoTitle: 'How to turn a photo into a poem with AI',
    descriptions: {
      '/': 'Turn a photo into a poem or let the weather inspire a verse. Read in English or Chinese and keep recent poems in an iOS or Android home screen widget.',
      '/ai-poem': 'Write your first poem with AI in Echo. Compare a free verse poem and a letter about the same train platform, then choose a writing style and illustration.',
      '/photo-poem': 'Turn a photo into a poem in three steps. Compare two rainy day poems, choose a frame, keep the original picture and handle files over 10 MB in Echo.',
      '/daily-poem': 'Set a daily poem for 7:30 a.m. in Echo. Add a poetry widget to your iPhone or Android home screen and find out why a reminder did not arrive.',
      '/support': 'Get help with Echo sign-in, password resets, notifications, subscriptions, order IDs and account deletion, or contact the support team.',
      '/privacy': 'Learn how Echo handles your profile, poems and device information, how long it keeps data and how to manage consent or contact the team.',
      '/terms': 'Read the terms for using Echo, including account rules, content rights, Echo Pro subscriptions, cancellations and support.',
      '/delete-account': 'Request deletion of your Echo account by email. Learn how confirmation works and how to cancel an App Store or Google Play subscription separately.',
    },
  },
};

const titleKeys = {
  '/ai-poem': 'guide.ai-poem', '/photo-poem': 'guide.photo-poem', '/daily-poem': 'guide.daily-poem',
  '/support': 'footer.support', '/privacy': 'footer.privacy', '/terms': 'footer.terms',
  '/delete-account': 'footer.delete_account',
};

function pageHead(locale: Locale, page: PublicPage) {
  const meta = metadata[locale];
  const siteName = translations[locale]['site.name'];
  const label = page === '/' ? siteName : translations[locale][titleKeys[page]];
  const heading = page === '/photo-poem' ? meta.photoTitle : label;
  const title = page === '/' ? meta.title : heading + ' · ' + siteName;
  const description = meta.descriptions[page];
  const url = origin + localizedPath(locale, page);
  const image = origin + '/logo-square.png';
  const siteId = origin + '/#website';
  const isGuide = guideTopics.some(topic => page === '/' + topic);
  const schema = {
    '@context': 'https://schema.org',
    ...(url === origin + '/' ? {
      '@type': 'WebSite', '@id': siteId, name: siteName,
      alternateName: ['回响', '回響 Echo', 'echo.arborm.co'],
    } : {
      '@type': 'WebPage', name: title,
      isPartOf: { '@type': 'WebSite', '@id': siteId, url: origin + '/', name: translations['zh-CN']['site.name'] },
    }),
    url, description, inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'Arbor M.', alternateName: '阿博木', url: 'https://arborm.co/' },
    ...(isGuide && {
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: siteName, item: origin + localizedPath(locale, '/') },
          { '@type': 'ListItem', position: 2, name: label, item: url },
        ],
      },
    }),
  };
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={url} />
    {locales.map(lang => (
      <link key={lang} rel="alternate" hrefLang={languages[lang].alternate} href={origin + localizedPath(lang, page)} />
    ))}
    <link rel="alternate" hrefLang="x-default" href={origin + page} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={url} />
    <meta property="og:site_name" content={siteName} />
    <meta property="og:locale" content={languages[locale].og} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    {page === '/' && <link rel="preload" as="image" href="/screens/hero.webp" />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </>;
}

function renderPage(locale: Locale, page: PublicPage | typeof confirmation) {
  const path = localizedPath(locale, page);
  const head = page === confirmation
    ? '<title>Echo · 删除账号确认</title><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">'
    : renderToStaticMarkup(pageHead(locale, page));
  const body = renderToString(
    <StaticRouter location={path} basename={languages[locale].base}>
      <LanguageProvider initialLocale={locale}><App /></LanguageProvider>
    </StaticRouter>
  );
  return { path, locale, head, body };
}

export function renderSite() {
  const pages = locales.flatMap(locale => publicPages.map(page => renderPage(locale, page)));
  const urls = pages.map(({ path }) => '  <url><loc>' + origin + path + '</loc></url>');
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n');
  return { pages: [...pages, renderPage('zh-CN', confirmation)], sitemap };
}

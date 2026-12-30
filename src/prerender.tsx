import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { App } from './App';
import { LanguageProvider, type Locale } from './i18n';
import { translations } from './i18n/locales';
import { confirmation, languages, locales, localizedPath, origin, publicPages, type PublicPage } from './site';

const metadata = {
  'zh-CN': {
    name: '回响 Echo',
    title: '回响 Echo · AI 写诗、拍照写诗与每日一诗',
    descriptions: {
      '/': '用回响把照片、天气和节气写成诗。翻看七款诗笺，切换简体、繁体和英文译文，在桌面小组件读诗。支持 iOS 和 Android，可免登录体验。',
      '/photo-poem': '在回响里拍照或从相册选图，用 AI 为照片写一首诗。了解照片大小限制、预览与更换步骤，以及游客作品的保存方式。',
      '/daily-poem': '在回响设置每日一诗和读诗时间，把诗歌小组件放到 iPhone 或 Android 桌面，翻看最近的诗，排查提醒问题。',
      '/support': '联系回响支持团队，查找登录、找回密码、通知、订阅取消、订单号和账号删除的常见问题解答。',
      '/privacy': '了解回响如何使用和保存个人资料、作品和设备信息，以及如何管理授权、联系团队和行使数据权利。',
      '/terms': '查看回响的服务范围、账号规则、作品使用、Echo Pro 订阅及取消方式等用户协议条款。',
      '/delete-account': '在网页上申请删除回响账号。了解邮件确认、数据删除时间和单独取消 App Store 或 Google Play 订阅的步骤。',
    },
  },
  'zh-TW': {
    name: '回響 Echo',
    title: '回響 Echo · AI 寫詩、拍照寫詩與每日一詩',
    descriptions: {
      '/': '用回響把照片、天氣和節氣寫成詩。翻看七款詩箋，切換繁體、簡體與英文譯文，在桌面小工具讀詩。支援 iOS 和 Android，可免登入體驗。',
      '/photo-poem': '在回響裡拍照或從相簿選圖，用 AI 為照片寫一首詩。了解照片大小限制、預覽與更換步驟，以及訪客作品的儲存方式。',
      '/daily-poem': '在回響設定每日一詩和讀詩時間，把詩歌小工具放到 iPhone 或 Android 主畫面，翻看最近的詩，排查提醒問題。',
      '/support': '聯絡回響支援團隊，查找登入、重設密碼、通知、取消訂閱、訂單編號和刪除帳號的常見問題解答。',
      '/privacy': '了解回響如何使用和保存個人資料、作品和裝置資訊，以及如何管理授權、聯絡團隊和行使資料權利。',
      '/terms': '查看回響的服務範圍、帳號規則、作品使用、Echo Pro 訂閱及取消方式等使用者協議條款。',
      '/delete-account': '在網頁上申請刪除回響帳號。了解電子郵件確認、資料刪除時間和另外取消 App Store 或 Google Play 訂閱的步驟。',
    },
  },
  en: {
    name: 'Echo',
    title: 'Echo · AI Poetry App for Photo Poems and Daily Poems',
    descriptions: {
      '/': 'Turn a photo into a poem or let the weather inspire a verse. Read in English or Chinese and keep recent poems in an iOS or Android home screen widget.',
      '/photo-poem': 'Write a poem from a photo with Echo. Learn how to pick a picture, check its size, preview it and keep the finished poem with the original image.',
      '/daily-poem': 'Set a daily reading time in Echo, add the poetry widget to your iPhone or Android home screen, browse recent poems and troubleshoot missing reminders.',
      '/support': 'Get help with Echo sign-in, password resets, notifications, subscriptions, order IDs and account deletion, or contact the support team.',
      '/privacy': 'Learn how Echo handles your profile, poems and device information, how long it keeps data and how to manage consent or contact the team.',
      '/terms': 'Read the terms for using Echo, including account rules, content rights, Echo Pro subscriptions, cancellations and support.',
      '/delete-account': 'Request deletion of your Echo account by email. Learn how confirmation works and how to cancel an App Store or Google Play subscription separately.',
    },
  },
};

const titleKeys = {
  '/photo-poem': 'guide.photo-poem', '/daily-poem': 'guide.daily-poem',
  '/support': 'footer.support', '/privacy': 'footer.privacy', '/terms': 'footer.terms',
  '/delete-account': 'footer.delete_account',
};

function pageHead(locale: Locale, page: PublicPage) {
  const meta = metadata[locale];
  const title = page === '/' ? meta.title : translations[locale][titleKeys[page]] + ' · ' + meta.name;
  const description = meta.descriptions[page];
  const url = origin + localizedPath(locale, page);
  const image = origin + '/logo-square.png';
  const schema = {
    '@context': 'https://schema.org',
    '@type': page === '/' ? 'WebSite' : 'WebPage',
    name: page === '/' ? meta.name : title,
    url, description, inLanguage: locale,
    publisher: { '@type': 'Organization', name: 'Arbor M.', url: 'https://arborm.co/' },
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
    <meta property="og:site_name" content={meta.name} />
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

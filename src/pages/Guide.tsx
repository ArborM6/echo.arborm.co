import { Link } from 'react-router-dom';
import { LegalLayout } from '../components/LegalLayout';
import { useLanguage } from '../i18n';

const guides = {
  'photo-poem': {
    'zh-CN': {
      title: '拍照写诗，把一张照片写成一首诗',
      intro: '从相册里挑一张想多看几眼的照片。回响会根据画面用 AI 写诗，把原来的照片和诗留在同一页。',
      sections: [
        ['怎么选照片？', '试试雨后街角那把还在滴水的伞。把整条街拍进去，诗里也许会出现路灯和晚归的人。走近一些，只留下伞尖和水洼，写出来的可能就是一滴雨的故事。'],
        ['从拍照到成诗', '打开回响的「拍照写诗」，选「拍照写作」或「相册写作」。照片大小不能超过 10 MB。在预览里检查构图，想换照片就点「换一张」，准备好后点「开始写诗」。'],
        ['照片会怎么用？', '照片会用于 AI 创作，也会成为这首诗的配图。拍摄时间和大致位置也可能成为写作素材。请先检查画面里有没有不想分享的人脸、住址或证件。'],
        ['需要注册吗？', '可以先以游客身份写诗。游客作品保存在这台设备上，卸载前请先保存想留下的诗，或登录后选择导入。'],
      ],
    },
    'zh-TW': {
      title: '拍照寫詩，把一張照片寫成一首詩',
      intro: '從相簿裡挑一張想多看幾眼的照片。回響會根據畫面用 AI 寫詩，把原來的照片和詩留在同一頁。',
      sections: [
        ['怎麼選照片？', '試試雨後街角那把還在滴水的傘。把整條街拍進去，詩裡也許會出現路燈和晚歸的人。走近一些，只留下傘尖和水窪，寫出來的可能就是一滴雨的故事。'],
        ['從拍照到成詩', '開啟回響的「拍照寫詩」，選「拍照寫作」或「相簿寫作」。照片大小不能超過 10 MB。在預覽中確認構圖，想換照片就點「換一張」，準備好後點「開始寫詩」。'],
        ['照片會怎麼使用？', '照片會用於 AI 創作，也會成為這首詩的配圖。拍攝時間和大致位置也可能成為寫作素材。請先檢查畫面裡有沒有不想分享的人臉、住址或證件。'],
        ['需要註冊嗎？', '可以先以訪客身分寫詩。訪客作品儲存在這台裝置上，移除 App 前請先保存想留下的詩，或登入後選擇匯入。'],
      ],
    },
    en: {
      title: 'How to turn a photo into a poem with AI',
      intro: 'Pick a picture you keep coming back to. Echo writes a poem from the scene and keeps the original photo beside the words.',
      sections: [
        ['Find a detail worth keeping', 'Take a rainy street corner. A wide shot might inspire a poem about the streetlights and people heading home. Move closer until only the tip of an umbrella and a puddle remain, and you might get the story of a single drop.'],
        ['From camera roll to poem', 'Open Photo Poem in Echo. Choose Write from a New Photo or Write from a Saved Photo. Use a photo up to 10 MB. Check the preview, tap Change photo to try another frame, or tap Start Writing.'],
        ['What happens to the picture?', 'AI uses the photo to write the poem. The same picture illustrates it. The time and approximate location of the shot may also inform the writing. Check for faces, addresses or documents you would prefer to keep private.'],
        ['Do I need an account?', 'You can write as a guest. Guest poems stay on this device. Save your favorites before uninstalling Echo, or sign in and choose to import them.'],
      ],
    },
  },
  'daily-poem': {
    'zh-CN': {
      title: '每日一诗与桌面小组件',
      intro: '可以让回响在晨茶时写一首新诗，也可以只把最近喜欢读的诗放在手机桌面，想读时翻一页。',
      sections: [
        ['怎样开启每日一诗？', '登录后，在设置里打开「每日一诗」，开启「每日自动写诗」，再选一个读诗时刻。想收到提醒，还需要允许系统通知。写作额度以 App 内显示为准。'],
        ['怎样把诗放到桌面？', '在手机主屏幕的小组件列表里搜索 Echo，添加 4×4 大尺寸组件。游客也能使用。还没写过诗时，游客可以先读精选诗。'],
        ['怎样翻看旧诗？', '组件最多显示最近十首诗。Android 和 iOS 17 及以上可以点标题两侧的箭头切换。长诗在 Android 上可以上下滚动，在 iOS 17 及以上可以点上下箭头翻页。点正文可回到回响阅读全文。'],
        ['今天没有收到诗？', '先打开回响看看是否已有新诗。有诗却没收到提醒，检查系统通知权限。如果没有新诗，检查剩余写作额度，以及久未打开应用后自动写诗是否已暂停。'],
      ],
    },
    'zh-TW': {
      title: '每日一詩與桌面小工具',
      intro: '可以讓回響在晨茶時寫一首新詩，也可以只把最近喜歡讀的詩放在手機桌面，想讀時翻一頁。',
      sections: [
        ['怎樣開啟每日一詩？', '登入後，在設定裡開啟「每日一詩」，啟用每日自動寫詩，再選一個讀詩時刻。想收到提醒，還需要允許系統通知。寫作額度以 App 內顯示為準。'],
        ['怎樣把詩放到桌面？', '在手機主畫面的小工具列表裡搜尋 Echo，加入 4×4 大型小工具。訪客也能使用。還沒寫過詩時，訪客可以先讀精選詩。'],
        ['怎樣翻看舊詩？', '小工具最多顯示最近十首詩。Android 和 iOS 17 以上可以點標題兩側的箭頭切換。長詩在 Android 上可以上下捲動，在 iOS 17 以上可以點上下箭頭翻頁。點內文可回到回響閱讀全文。'],
        ['今天沒有收到詩？', '先開啟回響看看是否已有新詩。有詩卻沒收到提醒，檢查系統通知權限。若沒有新詩，檢查剩餘寫作額度，以及久未開啟 App 後自動寫詩是否已暫停。'],
      ],
    },
    en: {
      title: 'Daily poems and the Echo home screen widget',
      intro: 'Have Echo write a new poem over your morning tea, or keep recent poems on your home screen to read whenever you like.',
      sections: [
        ['Set a reading time', 'Sign in and open Daily Poem in Settings. Turn on automatic writing and pick a reading time. Allow notifications if you want a reminder. Check the app for your current writing allowance.'],
        ['Add the poetry widget', 'Search for Echo in the widget picker on your home screen and add the large 4×4 widget. Guests can use it too. If you have not written a guest poem yet, the widget can show curated poems.'],
        ['Read an earlier poem', 'The widget holds up to ten recent poems. On Android and iOS 17 or later, use the arrows beside the title to change poems. For longer poems, scroll on Android or tap the up and down arrows on iOS 17 or later. Tap the text to read the poem in Echo.'],
        ['Missing a daily poem?', 'Open Echo first. If the poem is there, check your notification permissions. If it is missing, check your remaining allowance and whether automatic writing paused after a long time away.'],
      ],
    },
  },
};

export function Guide({ topic }: { topic: keyof typeof guides }) {
  const { locale, t } = useLanguage();
  const guide = guides[topic][locale];
  const other = topic === 'photo-poem' ? 'daily-poem' : 'photo-poem';
  return (
    <LegalLayout label="ECHO · GUIDE" title={guide.title} updatedAt="">
      <p>{guide.intro}</p>
      {guide.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
        <Link reloadDocument to="/#download">
          {{ 'zh-CN': '下载回响', 'zh-TW': '下載回響', en: 'Download Echo' }[locale]} ↗
        </Link>
        <Link reloadDocument to={'/' + other}>{t('guide.' + other)} →</Link>
      </div>
    </LegalLayout>
  );
}

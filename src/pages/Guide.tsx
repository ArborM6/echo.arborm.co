import { Link } from 'react-router-dom';
import { LegalLayout } from '../components/LegalLayout';
import { useLanguage, type Locale } from '../i18n';
import { guideTopics, type GuideTopic } from '../site';

type GuideContent = {
  title: string;
  intro: string;
  stepsTitle: string;
  steps: string[];
  examples?: [label: string, text: string][];
  sections: [heading: string, body: string][];
};

const guides: Record<GuideTopic, Record<Locale, GuideContent>> = {
  'ai-poem': {
    'zh-CN': {
      title: '第一次用 AI 写诗，怎么选文体？',
      intro: '同一班晚点的列车，写成白话诗，可以只留站台上的一盏灯。写成家书，就有了一个在灯下等你的人。在回响里，你可以先想一想，这几行字是想留给自己，还是寄给谁。',
      stepsTitle: '在回响里写第一首诗',
      steps: [
        '在「设置」中打开「消息」。想从今天的天气、节气等素材出发，点「立即写作」。想写眼前的站台，就点「拍照写诗」并选一张照片。',
        '在「文体风格」里选白话诗或家书。喜欢短句和古典意象，也可以试试唐诗。这里只决定这一次的写法。',
        '开始写作。读完后，看看哪一句让你想起当时的声音、颜色或动作，再挑一张适合它的诗笺。',
      ],
      examples: [
        ['白话诗 · 站台', '列车晚了十分钟\n站台的长椅上\n月亮又挪出一个座位'],
        ['家书 · 站台', '妈，车晚了。\n你把门口的灯关了吧，\n那条路我闭着眼也认得。'],
      ],
      sections: [
        ['怎么让一首诗更像自己的经历？', '如果最舍不得的是送别时的一个动作，选那张有人向你挥手的照片。若想写的是冬天第一次降温的感觉，试试「立即写作」，再打开「灵感来源」看看这首诗参考了什么。'],
        ['诗和配图可以分开选吗？', '在「立即写作」中，可以单独选择是否生成配图。用照片写诗时，选「保留原图」就能把自己的照片配在诗旁。写作和配图的可用次数以 App 内显示为准。'],
      ],
    },
    'zh-TW': {
      title: '第一次用 AI 寫詩，怎麼選文體？',
      intro: '同一班誤點的列車，寫成白話詩，可以只留月台上的一盞燈。寫成家書，就有了一個在燈下等你的人。在回響裡，你可以先想一想，這幾行字是想留給自己，還是寄給誰。',
      stepsTitle: '在回響裡寫第一首詩',
      steps: [
        '在「設定」中開啟「訊息」。想從今天的天氣、節氣等素材出發，點「立即寫作」。想寫眼前的月台，就點「拍照寫詩」並選一張照片。',
        '在「文體風格」裡選白話詩或家書。喜歡短句和古典意象，也可以試試唐詩。這裡只決定這一次的寫法。',
        '開始寫作。讀完後，看看哪一句讓你想起當時的聲音、顏色或動作，再挑一張適合它的詩箋。',
      ],
      examples: [
        ['白話詩 · 月台', '列車晚了十分鐘\n月台的長椅上\n月亮又挪出一個座位'],
        ['家書 · 月台', '媽，車誤點了。\n你把門口的燈關了吧，\n那條路我閉著眼也認得。'],
      ],
      sections: [
        ['怎麼讓一首詩更像自己的經歷？', '如果最捨不得的是送別時的一個動作，選那張有人向你揮手的照片。若想寫的是冬天第一次降溫的感覺，試試「立即寫作」，再打開「靈感來源」看看這首詩參考了什麼。'],
        ['詩和配圖可以分開選嗎？', '在「立即寫作」中，可以單獨選擇是否產生配圖。用照片寫詩時，選「保留原圖」就能把自己的照片配在詩旁。寫作和配圖的可用次數以 App 內顯示為準。'],
      ],
    },
    en: {
      title: 'How to write a poem with AI and choose a style',
      intro: 'A late train can give you a poem about the light on the platform or a letter to the person waiting up for you. Before you choose a style in Echo, think about who will read the words.',
      stepsTitle: 'Write your first poem in Echo',
      steps: [
        'In Settings, open Messages. Choose Write Now for inspiration from the weather or season, or Photo Poem to start with a picture of the platform.',
        'Pick a writing style for this piece. Try modern verse for a small observation, a letter to address someone directly, or Tang poetry for a more compact form.',
        'Start writing. Notice which line brings back a sound, color or gesture, then choose a paper design to frame the words.',
      ],
      examples: [
        ['Modern verse · Platform', 'Ten minutes late.\nOn the platform bench\nthe moon makes room for one more.'],
        ['Letter · Platform', 'Mum, the train is late.\nYou can switch off the porch light.\nI know the way with my eyes closed.'],
      ],
      sections: [
        ['How can I make a poem more personal?', 'If the detail you remember is a hand waving goodbye, pick a photo that catches the gesture. For the first cold day of winter, try Write Now and check Inspiration Sources to see what went into the poem.'],
        ['Can I choose the illustration separately?', 'Write Now lets you turn illustrations on or off. For a photo poem, choose Keep Original to pair your own picture with the words. Check the app for your writing and illustration allowances.'],
      ],
    },
  },
  'photo-poem': {
    'zh-CN': {
      title: '拍照写诗，怎样用照片生成诗歌？',
      intro: '用手机拍一张照片，或者选一张相册里的旧照，就能让回响根据画面写诗。试试同一个雨天的两张照片，看看取景怎样改变诗里的主角。',
      stepsTitle: '从选照片到写好一首诗',
      steps: [
        '在回响的「设置」中打开「消息」，点「拍照写诗」，选「拍照写作」或「相册写作」。照片不能超过 10 MB。',
        '在预览里检查构图。想换照片就点「换一张」，然后选择文体风格。想把实拍照片放在诗旁，选「保留原图」。',
        '点「开始写诗」。完成后，打开诗笺，把诗句和照片对照着读。',
      ],
      examples: [
        ['远景 · 雨后的街口', '绿灯一亮\n一河的伞\n流向街的另一岸'],
        ['近景 · 收起的伞', '回到家，关上门\n伞尖还在门垫上\n慢慢地下雨'],
      ],
      sections: [
        ['怎么选照片？', '试试雨后街角那把还在滴水的伞。把整条街拍进去，诗里也许会出现路灯和晚归的人。走近一些，只留下伞尖和水洼，写出来的可能就是一滴雨的故事。'],
        ['照片超过 10 MB 怎么办？', '先保留原件，另存一份尺寸较小的副本。也可以裁掉多余背景，让伞尖、水洼这样的细节更突出，再从相册选取副本。'],
        ['照片会怎么用？', 'AI 会根据画面创作，拍摄时间和大致位置也可能成为写作素材。请先检查画面里有没有不想分享的人脸、住址或证件。'],
        ['需要注册吗？', '可以先以游客身份写诗。游客作品保存在这台设备上，卸载前请先保存想留下的诗，或登录后选择导入。'],
      ],
    },
    'zh-TW': {
      title: '拍照寫詩，怎樣用照片生成詩歌？',
      intro: '用手機拍一張照片，或者選一張相簿裡的舊照，就能讓回響根據畫面寫詩。試試同一個雨天的兩張照片，看看取景怎樣改變詩裡的主角。',
      stepsTitle: '從選照片到寫好一首詩',
      steps: [
        '在回響的「設定」中開啟「訊息」，點「拍照寫詩」，選「拍照寫作」或「相簿寫作」。照片不能超過 10 MB。',
        '在預覽裡確認構圖。想換照片就點「換一張」，然後選擇文體風格。想把實拍照片放在詩旁，選「保留原圖」。',
        '點「開始寫詩」。完成後，打開詩箋，把詩句和照片對照著讀。',
      ],
      examples: [
        ['遠景 · 雨後的街口', '綠燈一亮\n一河的傘\n流向街的另一岸'],
        ['近景 · 收起的傘', '回到家，關上門\n傘尖還在門墊上\n慢慢地下雨'],
      ],
      sections: [
        ['怎麼選照片？', '試試雨後街角那把還在滴水的傘。把整條街拍進去，詩裡也許會出現路燈和晚歸的人。走近一些，只留下傘尖和水窪，寫出來的可能就是一滴雨的故事。'],
        ['照片超過 10 MB 怎麼辦？', '先保留原檔，另存一份尺寸較小的副本。也可以裁掉多餘背景，讓傘尖、水窪這樣的細節更突出，再從相簿選取副本。'],
        ['照片會怎麼使用？', 'AI 會根據畫面創作，拍攝時間和大致位置也可能成為寫作素材。請先檢查畫面裡有沒有不想分享的人臉、住址或證件。'],
        ['需要註冊嗎？', '可以先以訪客身分寫詩。訪客作品儲存在這台裝置上，移除 App 前請先保存想留下的詩，或登入後選擇匯入。'],
      ],
    },
    en: {
      title: 'How to turn a photo into a poem with AI',
      intro: 'Take a picture or choose one from your library. Echo uses the scene to write a poem. Try two photos of the same rainy day to see how framing changes the subject.',
      stepsTitle: 'From camera roll to poem',
      steps: [
        'In Echo, open Messages in Settings and tap Photo Poem. Select Write from a New Photo or Write from a Saved Photo. Use a picture up to 10 MB.',
        'Check the preview and tap Change photo to try another frame. Choose a writing style and select Keep Original to use your photo as the illustration.',
        'Tap Start Writing. Open the finished poem and read it alongside your picture.',
      ],
      examples: [
        ['Wide shot · A crossing', 'The light turns green.\nA river of umbrellas\nflows to the opposite bank.'],
        ['Close-up · A folded umbrella', 'Home at last, the door shut,\nthe tip of my umbrella\nstill raining on the mat.'],
      ],
      sections: [
        ['Find a detail worth keeping', 'Take a rainy street corner. A wide shot might inspire a poem about the streetlights and people heading home. Move closer until only the tip of an umbrella and a puddle remain, and you might get the story of a single drop.'],
        ['What if the file is larger than 10 MB?', 'Keep the original and save a smaller copy. Try cropping out the background to bring out one detail, such as the tip of the umbrella. Select the smaller copy from your library.'],
        ['What happens to the picture?', 'AI uses the photo to write the poem. The time and approximate location of the shot may also inform the writing. Check for faces, addresses or documents you would prefer to keep private.'],
        ['Do I need an account?', 'You can write as a guest. Guest poems stay on this device. Save your favorites before uninstalling Echo, or sign in and choose to import them.'],
      ],
    },
  },
  'daily-poem': {
    'zh-CN': {
      title: '每日一诗与桌面小组件',
      intro: '想在早晨收到一首新诗，开启「每日一诗」。只想把已经写好的诗放在手机桌面，添加回响小组件就够了，游客也能用。',
      stepsTitle: '怎样把每日一诗设在早上 7 点半？',
      steps: [
        '登录回响，在「设置」里打开「每日一诗」，开启「每日自动写诗」。每次自动写诗都会计入月度写作额度。',
        '进入「读诗时刻」，选「自定义」，把提醒时间设为 07:30。也可以直接选早茶、通勤或睡前。',
        '想在锁屏时收到提醒，请在手机系统设置里允许回响发送通知。',
      ],
      sections: [
        ['不登录也能收到每日提醒吗？', '可以。游客设置读诗时刻后，手机会在本机提醒你读一首精选诗。想每天自动生成一首新诗，请先登录并开启「每日自动写诗」。'],
        ['怎样把诗放到 iPhone 或安卓桌面？', '长按主屏幕空白处，打开添加小组件的菜单，搜索 Echo，添加 4×4 大尺寸组件。还没写过诗的游客可以先读精选诗。'],
        ['怎样翻看旧诗？', '组件最多显示最近十首诗。Android 和 iOS 17 及以上可以点标题两侧的箭头切换。长诗在 Android 上可以上下滚动，在 iOS 17 及以上可以点上下箭头翻页。点正文可回到回响阅读全文。'],
        ['今天没有收到诗？', '打开回响看今天有没有新诗。有诗却没收到提醒，检查系统通知权限。如果没有新诗，检查剩余写作额度。连续 30 天没有打开回响，自动写诗会暂停，回来后可在「每日一诗」里重新开启。'],
      ],
    },
    'zh-TW': {
      title: '每日一詩與桌面小工具',
      intro: '想在早晨收到一首新詩，開啟「每日一詩」。只想把已經寫好的詩放在手機桌面，加入回響小工具就夠了，訪客也能用。',
      stepsTitle: '怎樣把每日一詩設在早上 7 點半？',
      steps: [
        '登入回響，在「設定」裡開啟「每日一詩」，啟用「每日自動寫詩」。每次自動寫詩都會計入月度寫作額度。',
        '進入「讀詩時刻」，選「自訂」，把提醒時間設為 07:30。也可以直接選早茶、通勤或睡前。',
        '想在鎖定畫面收到提醒，請在手機系統設定裡允許回響傳送通知。',
      ],
      sections: [
        ['不登入也能收到每日提醒嗎？', '可以。訪客設定讀詩時刻後，手機會在本機提醒你讀一首精選詩。想每天自動寫一首新詩，請先登入並開啟「每日自動寫詩」。'],
        ['怎樣把詩放到 iPhone 或 Android 主畫面？', '長按主畫面空白處，開啟加入小工具的選單，搜尋 Echo，加入 4×4 大型小工具。還沒寫過詩的訪客可以先讀精選詩。'],
        ['怎樣翻看舊詩？', '小工具最多顯示最近十首詩。Android 和 iOS 17 以上可以點標題兩側的箭頭切換。長詩在 Android 上可以上下捲動，在 iOS 17 以上可以點上下箭頭翻頁。點內文可回到回響閱讀全文。'],
        ['今天沒有收到詩？', '打開回響看今天有沒有新詩。有詩卻沒收到提醒，檢查系統通知權限。若沒有新詩，檢查剩餘寫作額度。連續 30 天沒有開啟回響，自動寫詩會暫停，回來後可在「每日一詩」裡重新開啟。'],
      ],
    },
    en: {
      title: 'Daily poems and the Echo home screen widget',
      intro: 'Turn on Daily Poem to wake up to a new poem. If you just want to read earlier poems on your home screen, add the Echo widget. It works for guests too.',
      stepsTitle: 'Set a daily poem for 7:30 in the morning',
      steps: [
        'Sign in to Echo. In Settings, open Daily Poem and turn on Daily Auto-Poem. Each new poem counts toward your monthly writing allowance.',
        'Under Reading Time, choose Custom and set the time to 07:30. You can also pick Morning tea, Commute or Bedtime.',
        'To receive a reminder on your lock screen, allow notifications for Echo in your phone settings.',
      ],
      sections: [
        ['Can I get reminders without signing in?', 'Yes. Guest reminders are scheduled on your device and feature a selected poem. To have Echo write a new poem each day, sign in and enable Daily Auto-Poem.'],
        ['Add the poetry widget on iPhone or Android', 'Touch and hold an empty area on your home screen. Open the widget picker, search for Echo and add the large 4×4 widget. Guests who have not written a poem yet can read selected poems.'],
        ['Read an earlier poem', 'The widget holds up to ten recent poems. On Android and iOS 17 or later, use the arrows beside the title to change poems. For longer poems, scroll on Android or tap the up and down arrows on iOS 17 or later. Tap the text to read the poem in Echo.'],
        ['Missing a daily poem?', 'Open Echo first. If the poem is there, check your notification permissions. If it is missing, check your remaining writing allowance. Daily writing pauses after 30 days of inactivity. Turn it back on in Daily Poem when you return.'],
      ],
    },
  },
};

export function Guide({ topic }: { topic: GuideTopic }) {
  const { locale, t } = useLanguage();
  const guide = guides[topic][locale];
  const breadcrumb = (
    <nav className="text-[14px] leading-relaxed tracking-normal ink-soft">
      <Link reloadDocument to="/" className="underline underline-offset-4">{t('site.name')}</Link>
      <span className="mx-2" aria-hidden="true">/</span>
      <span aria-current="page">{t('guide.' + topic)}</span>
    </nav>
  );
  return (
    <LegalLayout label={breadcrumb} title={guide.title} updatedAt="">
      <p>{guide.intro}</p>
      <section>
        <h2>{guide.stepsTitle}</h2>
        <ol className="list-decimal pl-5 leading-loose space-y-3 marker:text-[var(--gold)]">
          {guide.steps.map(step => <li key={step} className="pl-2">{step}</li>)}
        </ol>
      </section>
      {guide.examples && (
        <section>
          <h2>{t('guide.examples')}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {guide.examples.map(([label, verse]) => (
              <figure key={label} className="rounded-xl bg-[var(--paper-warm)] p-5">
                <figcaption className="mb-3 text-sm ink-soft">{label}</figcaption>
                <blockquote className="whitespace-pre-line leading-loose">{verse}</blockquote>
              </figure>
            ))}
          </div>
        </section>
      )}
      {guide.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <h2>{t('guide.related')}</h2>
      <div className="flex flex-col items-start gap-4">
        {guideTopics.filter(other => other !== topic).map(other => (
          <Link key={other} reloadDocument to={'/' + other}>{t('guide.' + other)} →</Link>
        ))}
        <Link reloadDocument to="/#download">
          {{ 'zh-CN': '下载回响', 'zh-TW': '下載回響', en: 'Download Echo' }[locale]} ↗
        </Link>
      </div>
    </LegalLayout>
  );
}

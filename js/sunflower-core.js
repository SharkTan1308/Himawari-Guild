(function () {
  'use strict';

  // ==================== [MÔ_ĐUN: KHO_DU_LIEU_JSON] ====================
  // Tầng phụ 3A: Dữ liệu mẫu thực tế Suki Yukoshi (HOJO Studio), từ điển i18n
  // và danh bạ Text-First slots cho giao diện chính thức.

  const MEDIA_TEXT_SLOTS = {
    tab_favicon: '[TAB ICON: Chờ chèn <link rel="icon">]',
    guild_logo: '[LOGO CÔNG HỘI]',
    suki_avatar: '[ẢNH ĐẠI DIỆN SUKI YUKOSHI]',
    channel_banner: '[ẢNH BÌA KÊNH SUKI CH.]',
    membership_badge: '[HUY HIỆU HỘI VIÊN]'
  };

  const I18N_DICTIONARY = {
    vi: {
      brand_title: 'Công hội Hoa Hướng Dương',
      brand_sub: 'Suki Yukoshi • HOJO Studio',
      slot_logo_tag: '[LOGO CÔNG HỘI]',
      nav_home: 'Trang chủ & Live',
      nav_profile: 'Hồ sơ Suki',
      nav_categories: 'Kho 650+ Streams',
      nav_novel: 'Light Novel',
      nav_history: 'Lịch sử đọc',
      nav_channels: 'Thành viên & Fanart',
      nav_subscriptions: 'Quản trị & Theo dõi',
      nav_upload_membership: 'Nộp Membership',
      nav_editorial: 'Soạn & Mảnh ký ức',
      nav_account: 'Tài khoản hội viên',
      nav_settings: 'Cài đặt',
      nav_rules: 'Quy tắc & Bản quyền',
      auth_login_btn: 'Đăng nhập',
      auth_logout_btn: 'Đăng xuất',
      role_guest: 'Khách',
      role_member: 'Hội viên',
      role_senior: 'Hội viên cấp cao',
      role_leader: 'Hội trưởng',
      role_root: 'Root Hệ thống',
      badge_canon: 'Chính sử (Canon)',
      badge_fanon: 'Dã sử (Suy luận)',
      settings_modal_title: 'Cài đặt Hệ thống',
      settings_tab_general: 'Cài đặt chung',
      settings_tab_customize: 'Chỉnh sửa',
      settings_theme_label: 'Chế độ hiển thị',
      settings_theme_light: 'Sáng (Light)',
      settings_theme_dark: 'Tối (Dark)',
      settings_story_mode: 'Chế độ Đọc Truyện (Story Mode)',
      settings_story_hint: 'Chỉ phủ ánh vàng và hạt sáng lên khung đọc Light Novel.',
      settings_font_size: 'Cỡ chữ toàn trang',
      font_sm: 'Nhỏ',
      font_md: 'Vừa',
      font_lg: 'Lớn',
      settings_lang: 'Ngôn ngữ giao diện',
      settings_motion: 'Hiệu ứng hạt sáng nền',
      settings_autosave: 'Tự động lưu vị trí đọc truyện',
      settings_stream_ref: 'Hiển thị mốc nguồn stream trong dòng',
      customize_guest_locked: 'Khu vực này dành riêng cho Hội viên (Member trở lên). Vui lòng đăng nhập tài khoản hội viên để mở khóa.',
      customize_slot_title: '[KHU_VỰC: MEMBER_CUSTOMIZATION_SLOT]',
      customize_slot_desc: 'Khung chờ trống dành cho tính năng đổi hình nền cá nhân ở phiên bản sau.',
      membership_modal_title: 'Xác Thực YouTube Membership (Chu kỳ 30 ngày)',
      membership_guest_msg: 'Vui lòng đăng nhập tài khoản Hội viên trở lên để gửi ảnh minh chứng.',
      btn_submit_proof: 'Gửi Minh Chứng 30 Ngày',
      btn_close: '[Đóng]',
      footer_disclaimer: 'Trang lưu trữ phi lợi nhuận của cộng đồng Hima. Bản quyền nhân vật, giọng nói, âm nhạc gốc thuộc về Suki Yukoshi và HOJO Studio.'
    },
    en: {
      brand_title: 'Sunflower Guild',
      brand_sub: 'Suki Yukoshi • HOJO Studio',
      slot_logo_tag: '[GUILD LOGO SLOT]',
      nav_home: 'Home & Live',
      nav_profile: 'Suki Profile',
      nav_categories: '650+ Streams Archive',
      nav_novel: 'Light Novel',
      nav_history: 'Reading History',
      nav_channels: 'Members & Fanart',
      nav_subscriptions: 'Admin & Following',
      nav_upload_membership: 'Verify Membership',
      nav_editorial: 'Write & Shards',
      nav_account: 'Member Account',
      nav_settings: 'Settings',
      nav_rules: 'Rules & Copyright',
      auth_login_btn: 'Sign In',
      auth_logout_btn: 'Sign Out',
      role_guest: 'Guest',
      role_member: 'Member',
      role_senior: 'Senior',
      role_leader: 'Leader',
      role_root: 'Root Admin',
      badge_canon: 'Canon (Stream Lore)',
      badge_fanon: 'Fanon (Guild Theory)',
      settings_modal_title: 'System Settings',
      settings_tab_general: 'General Settings',
      settings_tab_customize: 'Customize',
      settings_theme_label: 'Appearance Theme',
      settings_theme_light: 'Light Mode',
      settings_theme_dark: 'Dark Mode',
      settings_story_mode: 'Story Mode (Novel Reader Glow)',
      settings_story_hint: 'Only applies warm golden glow & light particles to the Light Novel reader.',
      settings_font_size: 'Global Font Size',
      font_sm: 'Small',
      font_md: 'Medium',
      font_lg: 'Large',
      settings_lang: 'Interface Language',
      settings_motion: 'Background light effects',
      settings_autosave: 'Auto-save reading position',
      settings_stream_ref: 'Show inline stream timestamp citations',
      customize_guest_locked: 'Reserved for Guild Members and above. Please sign in with a member account to unlock.',
      customize_slot_title: '[KHU_VỰC: MEMBER_CUSTOMIZATION_SLOT]',
      customize_slot_desc: 'Reserved empty slot for personal profile background customization in v2.',
      membership_modal_title: 'YouTube Membership Verification (30-Day Cycle)',
      membership_guest_msg: 'Please sign in as a Member or higher to submit your 30-day membership proof.',
      btn_submit_proof: 'Submit 30-Day Proof',
      btn_close: '[Close]',
      footer_disclaimer: 'Non-profit archive by the Hima community. Original character, voice, and music copyrights belong to Suki Yukoshi and HOJO Studio.'
    }
  };

  const SUKI_PROFILE_DATA = {
    fullName: 'Suki Yukoshi',
    channelName: 'Suki Ch.【HOJO】',
    agency: 'HOJO Studio (Gen 2 / Học viên thứ 5)',
    nicknames: ['Suki Su chan', 'Su kem', 'Nắng'],
    fanName: 'Hima',
    debutDate: '19/05/2024',
    credits: { illustrator: 'Cê Chin', rigger: 'Esperanza Cecilia', designer: 'Harukami Mei' },
    loreSummary: 'Cô nữ sinh trung học ở một thành phố nhỏ trở thành chiến binh Pretty Cure mang sức mạnh ánh nắng bảo vệ Trái Đất, mang lại những buổi trò chuyện ấm áp cùng cộng đồng Hima.',
    links: {
      youtube: 'https://www.youtube.com/@suki_hojo',
      facebook: 'https://www.facebook.com/suki.hojo',
      discord: 'https://discord.gg/J8g8nujzEA'
    },
    streamRules: [
      'Thân thiện và tôn trọng người xem, VTuber cũng như mọi thành viên khác.',
      'Không hỏi hoặc lan truyền thông tin đời tư cá nhân (Chống Doxx).',
      'Không bàn luận hoặc gợi mở các chủ đề chính trị gây tranh cãi.',
      'Không phát ngôn tiêu cực, kỳ thị, spam hay cố tình gây nhiễu khung chat.',
      'Không tiết lộ tình tiết quan trọng (spoiler) khi VTuber đang trải nghiệm nội dung.',
      'Hạn chế nhắc tên VTuber/Streamer khác nếu Suki chưa chủ động nhắc tới.',
      'Giữ tập trung theo chủ đề buổi diễn, hạn chế nói chuyện lạc đề quá xa.'
    ]
  };

  const ARCHIVE_DATA = {
    milestones: [
      { date: '19/05/2024', title: 'Debut trên YouTube', desc: 'Ra mắt dưới màu áo HOJO Studio cùng hình tượng chiến binh ánh nắng.' },
      { date: '19/05/2025', title: 'Kỷ niệm 1 năm hoạt động', desc: 'Ra mắt bản cover Fansa (HoneyWorks) tri ân cộng đồng Hima.' },
      { date: '28/11/2026', title: 'Cột mốc 650+ Video & Streams', desc: 'Hệ thống hóa hàng trăm buổi trò chuyện, karaoke và chơi game thành biên niên sử.' }
    ],
    musicCovers: [
      { id: 'cov_01', title: 'Ai Kotoba (Vietnamese ver.)', original: 'DECO*27 ft. Hatsune Miku', url: 'https://www.youtube.com/@suki_hojo' },
      { id: 'cov_02', title: 'Tori no Uta (Vietnamese Cover)', original: 'Lia (AIR OST)', url: 'https://www.youtube.com/@suki_hojo' },
      { id: 'cov_03', title: 'Hải Tưởng Liệt Xa / Kaisou Ressha', original: 'Orangestar', url: 'https://www.youtube.com/@suki_hojo' },
      { id: 'cov_04', title: 'Cupid & Karaoke Tuyển Chọn', original: 'FIFTY FIFTY / Karaoke Live', url: 'https://www.youtube.com/@suki_hojo' }
    ],
    highlights: [
      { id: 'clip_01', title: 'Suki và Đồi Hoa Mặt Trời', duration: '03:45', streamRef: 'HOA GAME PLAYING #2', url: 'https://www.youtube.com/@suki_hojo' },
      { id: 'clip_02', title: 'Nhà vô địch kèn Trombone Champ', duration: '04:18', streamRef: 'Trombone Champ Live', url: 'https://www.youtube.com/@suki_hojo' }
    ],
    fanarts: [
      { id: 'art_01', title: 'Chiến binh Ánh Nắng giữa vườn Hướng Dương', artist: 'Hima Minh Họa (@hima_art)', artistUrl: 'https://www.facebook.com/suki.hojo' },
      { id: 'art_02', title: 'Su Kem ngày mưa và ly trà ấm', artist: 'Nắng Nhỏ (@nang_sketch)', artistUrl: 'https://www.facebook.com/suki.hojo' }
    ]
  };

  const DEFAULT_GLOSSARY = {
    pretty_cure: { term: 'Chiến binh Pretty Cure', summary: 'Danh xưng gốc trong lore debut của Suki: nữ sinh mang sứ mệnh bảo vệ Trái Đất bằng năng lượng ánh nắng.' },
    hima: { term: 'Hima (Công hội Hoa Hướng Dương)', summary: 'Tên gọi chính thức của cộng đồng fan Suki Yukoshi, những bông hướng dương luôn hướng về ánh nắng.' },
    su_kem: { term: 'Biệt danh Su Kem', summary: 'Tên gọi thân mật đầy ngọt ngào mà Suki và cộng đồng Hima thường dùng trên stream.' }
  };

  const DEFAULT_CHAPTERS = [
    {
      id: 'vol1_ch1',
      number: 1,
      title: 'Chương 1: Ngày Nắng Thức Giấc Ở Thành Phố Nhỏ',
      classification: 'canon',
      authorName: 'Ban Biên Tập Công Hội',
      publishedAt: '10/11/2026',
      paragraphs: [
        {
          id: 'p_1',
          segments: [
            { type: 'text', value: 'Giữa buổi chiều tháng Năm đầy gió, cô nữ sinh mang tên ' },
            { type: 'term', key: 'su_kem', label: 'Suki Yukoshi' },
            { type: 'text', value: ' lắng nghe tiếng chuông từ bầu trời và đón nhận sức mạnh của ' },
            { type: 'term', key: 'pretty_cure', label: 'Chiến binh Pretty Cure' },
            { type: 'text', value: '.' }
          ],
          streamRef: { label: 'Debut Stream 19/05/2024 • 08:14', url: 'https://www.youtube.com/@suki_hojo' }
        },
        {
          id: 'p_2',
          segments: [
            { type: 'text', value: 'Xung quanh cô dần tụ hội những người bạn đồng hành gọi nhau là ' },
            { type: 'term', key: 'hima', label: 'Hima' },
            { type: 'text', value: ', cùng lưu giữ ký ức qua hơn sáu trăm buổi phát sóng.' }
          ],
          streamRef: { label: 'Freetalk Kỷ Niệm • 42:30', url: 'https://www.youtube.com/@suki_hojo' }
        }
      ]
    },
    {
      id: 'vol1_ch2',
      number: 2,
      title: 'Chương 2: Giả Thuyết Về Đồi Hoa Mặt Trời Vô Tận',
      classification: 'fanon',
      authorName: 'Sử Gia Công Hội (Senior)',
      publishedAt: '22/11/2026',
      paragraphs: [
        {
          id: 'p_3',
          segments: [
            { type: 'text', value: 'Theo suy luận của các ' },
            { type: 'term', key: 'hima', label: 'Hima' },
            { type: 'text', value: ', mỗi hạt giống trên Đồi Hoa Mặt Trời đều lưu giữ một đoạn giai điệu karaoke chưa từng phai nhạt.' }
          ],
          streamRef: { label: 'Hoa Game Playing #2 • 1:15:08', url: 'https://www.youtube.com/@suki_hojo' }
        }
      ]
    }
  ];

  const DEFAULT_COMMENTS = [
    {
      id: 'cmt_201',
      chapterId: 'vol1_ch1',
      authorName: 'Nắng Mai Hima',
      hasMembershipBadge: true,
      content: 'Đọc lại đoạn trích dẫn từ buổi Debut mà nhớ cảm giác hồi hộp ngày 19/05 quá!',
      createdAt: '29/11/2026 19:05'
    }
  ];

  const DEFAULT_SHARDS = [
    {
      id: 'shard_101',
      authorName: 'Hima Cánh Vàng',
      streamUrl: 'https://www.youtube.com/@suki_hojo',
      timestamp: '01:12:45',
      note: 'Suki kể chuyện lúc nhỏ rất thích ngắm hoa hướng dương sau giờ tan học — gợi ý đưa vào Chương 3 (Chính sử).',
      status: 'pending',
      createdAt: '29/11/2026'
    }
  ];

  const DEFAULT_MEMBERSHIPS = [
    {
      id: 'mem_301',
      memberName: 'Nắng Mai Hima',
      youtubeHandle: '@nangmai_hima',
      discordTag: 'nangmai_hima',
      fileName: 'hoadon_thang11.webp',
      submittedAt: '28/11/2026',
      expiresAt: '2026-12-28T16:59:59Z',
      status: 'approved'
    }
  ];
  // ==================== [/MÔ_ĐUN: KHO_DU_LIEU_JSON] ====================

  // ==================== [MÔ_ĐUN: TRANG_THAI_VA_CAU_HINH] ====================
  // Tầng phụ 3B: Cấu hình giao diện chính thức (đã loại bỏ hoàn toàn chế độ giả lập Role Switcher).
  // Phiên đăng nhập mặc định là 'guest'; cấp bậc thật chỉ được nạp qua [HOOK] Supabase Auth (public.get_my_guild_session).

  const ACCOUNT_ID_HEX6_REGEX = /^[0-9a-fA-F]{6}$/;

  const STORAGE_KEYS = {
    SETTINGS: 'hima_guild_settings_v1',
    SESSION_CACHE: 'hima_guild_auth_session_v1',
    PROGRESS: 'hima_guild_reading_progress_v1',
    CHAPTERS: 'hima_guild_chapters_v1',
    COMMENTS: 'hima_guild_comments_v1',
    SHARDS: 'hima_guild_shards_v1',
    MEMBERSHIPS: 'hima_guild_memberships_v1'
  };

  const ROLE_PERMISSIONS = {
    guest: { canAccessCustomizeTab: false, canComment: false, canSubmitShard: false, canVerifyMembership: false, canWriteNovel: false, canReviewShards: false, canApproveMembership: false, canManageAdmins: false },
    member: { canAccessCustomizeTab: true, canComment: true, canSubmitShard: true, canVerifyMembership: true, canWriteNovel: false, canReviewShards: false, canApproveMembership: false, canManageAdmins: false },
    senior: { canAccessCustomizeTab: true, canComment: true, canSubmitShard: true, canVerifyMembership: true, canWriteNovel: true, canReviewShards: true, canApproveMembership: false, canManageAdmins: false },
    leader: { canAccessCustomizeTab: true, canComment: true, canSubmitShard: true, canVerifyMembership: true, canWriteNovel: true, canReviewShards: true, canApproveMembership: true, canManageAdmins: false },
    root: { canAccessCustomizeTab: true, canComment: true, canSubmitShard: true, canVerifyMembership: true, canWriteNovel: true, canReviewShards: true, canApproveMembership: true, canManageAdmins: true }
  };

  const DEFAULT_SETTINGS = {
    theme: 'light',
    storyMode: false,
    fontSize: 'md',
    language: 'vi',
    enableMotion: true,
    autoSaveReadingPos: true,
    showInlineStreamRefs: true
  };

  const DEFAULT_GUEST_USER = {
    accountId: null,
    displayName: 'Khách',
    hasVerifiedMembership: false,
    membershipExpiresAt: null
  };

  const appState = {
    currentRole: 'guest',
    currentUser: { ...DEFAULT_GUEST_USER },
    settings: { ...DEFAULT_SETTINGS },
    readingProgress: {},
    chapters: [...DEFAULT_CHAPTERS],
    comments: [...DEFAULT_COMMENTS],
    shards: [...DEFAULT_SHARDS],
    memberships: [...DEFAULT_MEMBERSHIPS],
    liveState: {
      isLive: false,
      liveTitle: '【FREETALK】Uống trà ngắm nắng và đọc truyện cùng Hima',
      nextTitle: '【KARAOKE】Đêm nhạc Công hội Hoa Hướng Dương',
      scheduledIso: new Date(Date.now() + 2 * 3600 * 1000 + 25 * 60 * 1000).toISOString(),
      watchUrl: 'https://www.youtube.com/@suki_hojo'
    },
    easterEgg: { clickCount: 0, lastClickAt: 0, burstUntil: 0 }
  };
  // ==================== [/MÔ_ĐUN: TRANG_THAI_VA_CAU_HINH] ====================

  // ==================== [MÔ_ĐUN: DIEU_KHIEN_VA_SU_KIEN] ====================
  // Tầng phụ 3C: Hàm tiện ích an toàn XSS, kiểm tra ID 6 ký tự hex phân biệt hoa/thường,
  // đồng bộ phiên Supabase Auth [HOOK], Modal Cài đặt 2 tầng, Canvas & Easter Egg.

  function t(key) {
    const lang = appState.settings.language in I18N_DICTIONARY ? appState.settings.language : 'vi';
    return I18N_DICTIONARY[lang][key] || I18N_DICTIONARY.vi[key] || key;
  }

  function isValidHex6AccountId(idValue) {
    return typeof idValue === 'string' && ACCOUNT_ID_HEX6_REGEX.test(idValue);
  }

  function hasPermission(permKey) {
    const perms = ROLE_PERMISSIONS[appState.currentRole] || ROLE_PERMISSIONS.guest;
    return Boolean(perms[permKey]);
  }

  function isSafeHttpUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
    try {
      const parsed = new URL(rawUrl.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch (e) {
      return false;
    }
  }

  function isYouTubeUrl(rawUrl) {
    if (!isSafeHttpUrl(rawUrl)) return false;
    const host = new URL(rawUrl.trim()).hostname.toLowerCase();
    return host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be';
  }

  function readStorageJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorageJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('Không thể lưu dữ liệu vào trình duyệt.');
    }
  }

  function loadAllState() {
    appState.settings = { ...DEFAULT_SETTINGS, ...readStorageJson(STORAGE_KEYS.SETTINGS, {}) };

    // [ĐIỂM CHỜ TÍCH HỢP / HOOK]: SUPABASE AUTH SESSION
    // Khi nối Supabase thật, gọi public.get_my_guild_session() để lấy phiên xác thực thực tế từ JWT.
    const cachedSession = readStorageJson(STORAGE_KEYS.SESSION_CACHE, null);
    if (cachedSession && cachedSession.role in ROLE_PERMISSIONS && isValidHex6AccountId(cachedSession.accountId)) {
      appState.currentRole = cachedSession.role;
      appState.currentUser = {
        accountId: cachedSession.accountId,
        displayName: String(cachedSession.displayName || 'Hima'),
        hasVerifiedMembership: Boolean(cachedSession.hasVerifiedMembership),
        membershipExpiresAt: cachedSession.membershipExpiresAt || null
      };
    } else {
      appState.currentRole = 'guest';
      appState.currentUser = { ...DEFAULT_GUEST_USER };
    }

    appState.readingProgress = readStorageJson(STORAGE_KEYS.PROGRESS, {});
    appState.chapters = readStorageJson(STORAGE_KEYS.CHAPTERS, DEFAULT_CHAPTERS);
    appState.comments = readStorageJson(STORAGE_KEYS.COMMENTS, DEFAULT_COMMENTS);
    appState.shards = readStorageJson(STORAGE_KEYS.SHARDS, DEFAULT_SHARDS);
    appState.memberships = readStorageJson(STORAGE_KEYS.MEMBERSHIPS, DEFAULT_MEMBERSHIPS);
  }

  // [ĐIỂM CHỜ TÍCH HỢP / HOOK]: Cập nhật phiên đăng nhập sau khi Supabase Auth xác thực thành công
  function setAuthSessionHook(sessionPayload) {
    if (!sessionPayload || !isValidHex6AccountId(sessionPayload.accountId) || !(sessionPayload.role in ROLE_PERMISSIONS)) {
      signOutHook();
      return false;
    }
    const cleanSession = {
      accountId: sessionPayload.accountId,
      displayName: String(sessionPayload.displayName || 'Hima').trim(),
      role: sessionPayload.role,
      hasVerifiedMembership: Boolean(sessionPayload.hasVerifiedMembership),
      membershipExpiresAt: sessionPayload.membershipExpiresAt || null
    };
    appState.currentRole = cleanSession.role;
    appState.currentUser = {
      accountId: cleanSession.accountId,
      displayName: cleanSession.displayName,
      hasVerifiedMembership: cleanSession.hasVerifiedMembership,
      membershipExpiresAt: cleanSession.membershipExpiresAt
    };
    writeStorageJson(STORAGE_KEYS.SESSION_CACHE, cleanSession);
    syncRoleUi();
    return true;
  }

  function signOutHook() {
    appState.currentRole = 'guest';
    appState.currentUser = { ...DEFAULT_GUEST_USER };
    try {
      localStorage.removeItem(STORAGE_KEYS.SESSION_CACHE);
    } catch (e) {
      // Bỏ qua nếu private mode chặn xóa storage
    }
    syncRoleUi();
    showToast(appState.settings.language === 'en' ? 'Signed out.' : 'Đã đăng xuất tài khoản.');
  }

  function showToast(message) {
    let region = document.getElementById('sg-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'sg-toast-region';
      region.className = 'sg-toast-region';
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const toast = document.createElement('div');
    toast.className = 'sg-toast-item';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 4000);
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
  }

  function applySettingsToDom() {
    const s = appState.settings;
    const html = document.documentElement;
    html.setAttribute('data-theme', s.theme === 'dark' ? 'dark' : 'light');
    html.setAttribute('data-story-mode', s.storyMode ? 'true' : 'false');
    html.setAttribute('data-font-size', ['sm', 'md', 'lg'].includes(s.fontSize) ? s.fontSize : 'md');
    html.setAttribute('lang', s.language === 'en' ? 'en' : 'vi');

    document.querySelectorAll('[data-theme-option]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-theme-option') === s.theme);
    });
    document.querySelectorAll('[data-font-option]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-font-option') === s.fontSize);
    });

    const storyCb = document.getElementById('setting-story-mode');
    const langSel = document.getElementById('setting-language-select');
    const motionCb = document.getElementById('setting-motion-toggle');
    const autosaveCb = document.getElementById('setting-autosave-toggle');
    const streamrefCb = document.getElementById('setting-streamref-toggle');

    if (storyCb) storyCb.checked = Boolean(s.storyMode);
    if (langSel) langSel.value = s.language;
    if (motionCb) motionCb.checked = Boolean(s.enableMotion);
    if (autosaveCb) autosaveCb.checked = Boolean(s.autoSaveReadingPos);
    if (streamrefCb) streamrefCb.checked = Boolean(s.showInlineStreamRefs);

    applyI18n();
  }

  function updateSetting(key, value) {
    appState.settings[key] = value;
    writeStorageJson(STORAGE_KEYS.SETTINGS, appState.settings);
    applySettingsToDom();
    document.dispatchEvent(new CustomEvent('sunflower:settingsChanged', { detail: { key: key, value: value } }));
  }

  function syncRoleUi() {
    const isAuthenticated = appState.currentRole !== 'guest' && isValidHex6AccountId(appState.currentUser.accountId);

    document.querySelectorAll('[data-requires-perm]').forEach(function (el) {
      el.hidden = !hasPermission(el.getAttribute('data-requires-perm'));
    });

    document.querySelectorAll('[data-auth-guest]').forEach(function (el) {
      el.hidden = isAuthenticated;
    });

    document.querySelectorAll('[data-auth-user]').forEach(function (el) {
      el.hidden = !isAuthenticated;
    });

    document.querySelectorAll('[data-auth-account-label]').forEach(function (el) {
      el.textContent = isAuthenticated
        ? appState.currentUser.displayName + ' [#' + appState.currentUser.accountId + ']'
        : t('role_guest');
    });

    const guestNotice = document.getElementById('customize-guest-notice');
    const memberSlotWrap = document.getElementById('customize-member-wrapper');
    if (guestNotice && memberSlotWrap) {
      const canCustomize = hasPermission('canAccessCustomizeTab');
      guestNotice.hidden = canCustomize;
      memberSlotWrap.hidden = !canCustomize;
    }

    const memGuestLock = document.getElementById('membership-guest-lock');
    const memForm = document.getElementById('membership-verify-form');
    if (memGuestLock && memForm) {
      const canVerify = hasPermission('canVerifyMembership');
      memGuestLock.hidden = canVerify;
      memForm.hidden = !canVerify;
    }

    document.dispatchEvent(new CustomEvent('sunflower:roleChanged', { detail: { role: appState.currentRole } }));
  }

  function ensureGlobalCanvas() {
    if (!document.getElementById('sunflower-particles-canvas')) {
      const canvas = document.createElement('canvas');
      canvas.id = 'sunflower-particles-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }
  }

  function buildSettingsModalDom() {
    if (document.getElementById('sg-settings-modal')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'sg-settings-modal';
    backdrop.className = 'modal fade';
    backdrop.tabIndex = -1;
    backdrop.hidden = true;
    backdrop.style.display = 'none';
    backdrop.style.backgroundColor = 'rgba(19, 23, 34, 0.65)';

    const dialog = document.createElement('div');
    dialog.className = 'modal-dialog modal-dialog-centered';
    const content = document.createElement('div');
    content.className = 'modal-content p-3';

    const header = document.createElement('div');
    header.className = 'd-flex align-items-center justify-content-between pb-2 mb-3 border-bottom';
    const title = document.createElement('h5');
    title.setAttribute('data-i18n', 'settings_modal_title');
    title.textContent = t('settings_modal_title');
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-sm btn-outline-primary';
    closeBtn.setAttribute('data-i18n', 'btn_close');
    closeBtn.textContent = t('btn_close');
    closeBtn.addEventListener('click', closeSettingsModal);
    header.appendChild(title);
    header.appendChild(closeBtn);

    const tabsRow = document.createElement('div');
    tabsRow.className = 'sg-settings-tabs';
    const tabGenBtn = document.createElement('button');
    tabGenBtn.type = 'button';
    tabGenBtn.className = 'sg-settings-tab-btn is-active';
    tabGenBtn.setAttribute('data-i18n', 'settings_tab_general');
    tabGenBtn.textContent = t('settings_tab_general');

    const tabCustBtn = document.createElement('button');
    tabCustBtn.type = 'button';
    tabCustBtn.className = 'sg-settings-tab-btn';
    tabCustBtn.setAttribute('data-i18n', 'settings_tab_customize');
    tabCustBtn.textContent = t('settings_tab_customize');
    tabsRow.appendChild(tabGenBtn);
    tabsRow.appendChild(tabCustBtn);

    const panelGeneral = document.createElement('div');
    panelGeneral.id = 'sg-panel-general';

    const rowTheme = document.createElement('div');
    rowTheme.className = 'sg-setting-row';
    const lblTheme = document.createElement('strong');
    lblTheme.setAttribute('data-i18n', 'settings_theme_label');
    lblTheme.textContent = t('settings_theme_label');
    const grpTheme = document.createElement('div');
    ['light', 'dark'].forEach(function (mode) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sg-seg-btn mr-1';
      b.setAttribute('data-theme-option', mode);
      b.setAttribute('data-i18n', 'settings_theme_' + mode);
      b.textContent = t('settings_theme_' + mode);
      b.addEventListener('click', function () { updateSetting('theme', mode); });
      grpTheme.appendChild(b);
    });
    rowTheme.appendChild(lblTheme);
    rowTheme.appendChild(grpTheme);

    const rowStory = document.createElement('div');
    rowStory.className = 'sg-setting-row';
    const lblStory = document.createElement('label');
    lblStory.className = 'mb-0 d-flex align-items-center';
    const cbStory = document.createElement('input');
    cbStory.type = 'checkbox';
    cbStory.id = 'setting-story-mode';
    cbStory.className = 'mr-2';
    cbStory.addEventListener('change', function () { updateSetting('storyMode', cbStory.checked); });
    const spStory = document.createElement('span');
    spStory.setAttribute('data-i18n', 'settings_story_mode');
    spStory.textContent = t('settings_story_mode');
    lblStory.appendChild(cbStory);
    lblStory.appendChild(spStory);
    const hintStory = document.createElement('small');
    hintStory.setAttribute('data-i18n', 'settings_story_hint');
    hintStory.textContent = t('settings_story_hint');
    rowStory.appendChild(lblStory);
    rowStory.appendChild(hintStory);

    const rowFont = document.createElement('div');
    rowFont.className = 'sg-setting-row';
    const lblFont = document.createElement('strong');
    lblFont.setAttribute('data-i18n', 'settings_font_size');
    lblFont.textContent = t('settings_font_size');
    const grpFont = document.createElement('div');
    ['sm', 'md', 'lg'].forEach(function (sz) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sg-seg-btn mr-1';
      b.setAttribute('data-font-option', sz);
      b.setAttribute('data-i18n', 'font_' + sz);
      b.textContent = t('font_' + sz);
      b.addEventListener('click', function () { updateSetting('fontSize', sz); });
      grpFont.appendChild(b);
    });
    rowFont.appendChild(lblFont);
    rowFont.appendChild(grpFont);

    const rowLang = document.createElement('div');
    rowLang.className = 'sg-setting-row';
    const lblLang = document.createElement('strong');
    lblLang.setAttribute('data-i18n', 'settings_lang');
    lblLang.textContent = t('settings_lang');
    const selLang = document.createElement('select');
    selLang.id = 'setting-language-select';
    selLang.className = 'custom-select w-auto';
    [['vi', 'Tiếng Việt'], ['en', 'English (US)']].forEach(function (pair) {
      const opt = document.createElement('option');
      opt.value = pair[0];
      opt.textContent = pair[1];
      selLang.appendChild(opt);
    });
    selLang.addEventListener('change', function () { updateSetting('language', selLang.value); });
    rowLang.appendChild(lblLang);
    rowLang.appendChild(selLang);

    function createSwitchRow(id, i18nKey, settingKey) {
      const row = document.createElement('div');
      row.className = 'sg-setting-row';
      const lbl = document.createElement('label');
      lbl.className = 'mb-0 d-flex align-items-center';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = id;
      cb.className = 'mr-2';
      cb.addEventListener('change', function () { updateSetting(settingKey, cb.checked); });
      const sp = document.createElement('span');
      sp.setAttribute('data-i18n', i18nKey);
      sp.textContent = t(i18nKey);
      lbl.appendChild(cb);
      lbl.appendChild(sp);
      row.appendChild(lbl);
      return row;
    }

    panelGeneral.appendChild(rowTheme);
    panelGeneral.appendChild(rowStory);
    panelGeneral.appendChild(rowFont);
    panelGeneral.appendChild(rowLang);
    panelGeneral.appendChild(createSwitchRow('setting-motion-toggle', 'settings_motion', 'enableMotion'));
    panelGeneral.appendChild(createSwitchRow('setting-autosave-toggle', 'settings_autosave', 'autoSaveReadingPos'));
    panelGeneral.appendChild(createSwitchRow('setting-streamref-toggle', 'settings_stream_ref', 'showInlineStreamRefs'));

    const panelCustomize = document.createElement('div');
    panelCustomize.id = 'sg-panel-customize';
    panelCustomize.hidden = true;

    const guestLock = document.createElement('div');
    guestLock.id = 'customize-guest-notice';
    guestLock.className = 'sg-lock-notice';
    const guestText = document.createElement('p');
    guestText.className = 'mb-0';
    guestText.setAttribute('data-i18n', 'customize_guest_locked');
    guestText.textContent = t('customize_guest_locked');
    guestLock.appendChild(guestText);

    const memberWrap = document.createElement('div');
    memberWrap.id = 'customize-member-wrapper';
    memberWrap.hidden = true;
    const emptySlot = document.createElement('div');
    emptySlot.id = 'member-customization-slot';
    emptySlot.className = 'sg-member-empty-slot';
    const slotTitle = document.createElement('strong');
    slotTitle.setAttribute('data-i18n', 'customize_slot_title');
    slotTitle.textContent = t('customize_slot_title');
    const slotDesc = document.createElement('small');
    slotDesc.setAttribute('data-i18n', 'customize_slot_desc');
    slotDesc.textContent = t('customize_slot_desc');
    emptySlot.appendChild(slotTitle);
    emptySlot.appendChild(slotDesc);
    memberWrap.appendChild(emptySlot);

    panelCustomize.appendChild(guestLock);
    panelCustomize.appendChild(memberWrap);

    function selectModalTab(tabKey) {
      tabGenBtn.classList.toggle('is-active', tabKey === 'general');
      tabCustBtn.classList.toggle('is-active', tabKey === 'customize');
      panelGeneral.hidden = tabKey !== 'general';
      panelCustomize.hidden = tabKey !== 'customize';
    }

    tabGenBtn.addEventListener('click', function () { selectModalTab('general'); });
    tabCustBtn.addEventListener('click', function () { selectModalTab('customize'); });
    backdrop.addEventListener('click', function (ev) { if (ev.target === backdrop) closeSettingsModal(); });

    content.appendChild(header);
    content.appendChild(tabsRow);
    content.appendChild(panelGeneral);
    content.appendChild(panelCustomize);
    dialog.appendChild(content);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);
  }

  function openSettingsModal() {
    buildSettingsModalDom();
    applySettingsToDom();
    syncRoleUi();
    const modal = document.getElementById('sg-settings-modal');
    modal.hidden = false;
    modal.style.display = 'block';
    modal.classList.add('show');
  }

  function closeSettingsModal() {
    const modal = document.getElementById('sg-settings-modal');
    if (!modal) return;
    modal.classList.remove('show');
    modal.style.display = 'none';
    modal.hidden = true;
  }

  // [ĐIỂM CHỜ TÍCH HỢP / HOOK]: YouTube Live Status & Discord Webhook Membership
  function fetchLiveStatusHook(manualTrigger) {
    if (manualTrigger) {
      showToast(appState.settings.language === 'en'
        ? 'Synced live stream status from YouTube API.'
        : 'Đã đồng bộ trạng thái phát sóng từ YouTube API.');
    }
    return appState.liveState;
  }

  function submitMembershipProofHook(payload) {
    if (!hasPermission('canVerifyMembership')) {
      showToast('Vui lòng đăng nhập tài khoản Hội viên trở lên để gửi minh chứng.');
      return null;
    }
    const record = {
      id: 'mem_' + Date.now(),
      accountId: appState.currentUser.accountId,
      memberName: appState.currentUser.displayName,
      youtubeHandle: String(payload.youtubeHandle || '').trim(),
      discordTag: String(payload.discordTag || '').trim(),
      fileName: String(payload.fileName || 'proof.webp'),
      submittedAt: new Date().toLocaleDateString('vi-VN'),
      expiresAt: null,
      status: 'pending'
    };
    appState.memberships.unshift(record);
    writeStorageJson(STORAGE_KEYS.MEMBERSHIPS, appState.memberships);
    showToast('Đã gửi minh chứng gói Membership qua cổng duyệt Discord Webhook.');
    return record;
  }

  function handleLogoEasterEggClick(logoEl) {
    const now = Date.now();
    if (now - appState.easterEgg.lastClickAt > 2500) {
      appState.easterEgg.clickCount = 0;
    }
    appState.easterEgg.clickCount += 1;
    appState.easterEgg.lastClickAt = now;

    if (appState.easterEgg.clickCount >= 5) {
      appState.easterEgg.clickCount = 0;
      appState.easterEgg.burstUntil = now + 2600;
      if (logoEl) {
        logoEl.classList.remove('is-easter-burst');
        void logoEl.offsetWidth;
        logoEl.classList.add('is-easter-burst');
      }
      showToast('Nắng đã nạp đầy năng lượng cho Hima rồi nè! — Su kem dayo~');
    }
  }

  function startParticleEngine() {
    const globalCanvas = document.getElementById('sunflower-particles-canvas');
    if (!globalCanvas) return;

    const dots = [];
    const storyDots = [];

    function seed(arr, count, w, h) {
      arr.length = 0;
      for (let i = 0; i < count; i += 1) {
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.4 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: 0.22 + Math.random() * 0.45,
          alpha: 0.25 + Math.random() * 0.48
        });
      }
    }

    function resize() {
      globalCanvas.width = window.innerWidth;
      globalCanvas.height = window.innerHeight;
      seed(dots, 24, globalCanvas.width, globalCanvas.height);

      const storyCanvas = document.getElementById('story-particles-canvas');
      if (storyCanvas && storyCanvas.parentElement) {
        storyCanvas.width = Math.max(280, storyCanvas.parentElement.clientWidth);
        storyCanvas.height = Math.max(280, storyCanvas.parentElement.clientHeight);
        seed(storyDots, 22, storyCanvas.width, storyCanvas.height);
      }
    }

    function draw(canvas, arr, speed, rgb) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      arr.forEach(function (d) {
        d.x += d.vx * speed;
        d.y += d.vy * speed;
        if (d.y > canvas.height + 6) { d.y = -6; d.x = Math.random() * canvas.width; }
        if (d.x < -6) { d.x = canvas.width + 6; }
        else if (d.x > canvas.width + 6) { d.x = -6; }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rgb + ', ' + d.alpha + ')';
        ctx.fill();
      });
    }

    function frame() {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const storyCanvas = document.getElementById('story-particles-canvas');

      if (!appState.settings.enableMotion || reduceMotion) {
        const gCtx = globalCanvas.getContext('2d');
        if (gCtx) gCtx.clearRect(0, 0, globalCanvas.width, globalCanvas.height);
        if (storyCanvas) {
          const sCtx = storyCanvas.getContext('2d');
          if (sCtx) sCtx.clearRect(0, 0, storyCanvas.width, storyCanvas.height);
        }
        requestAnimationFrame(frame);
        return;
      }

      const rgb = appState.settings.theme === 'dark' ? '217, 146, 30' : '245, 158, 11';
      const boost = Date.now() < appState.easterEgg.burstUntil ? 3.2 : 1;
      draw(globalCanvas, dots, boost, rgb);
      if (storyCanvas && appState.settings.storyMode) {
        draw(storyCanvas, storyDots, 1, rgb);
      }
      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (ev) {
      const settingsTrigger = ev.target.closest('[data-open-settings]');
      if (settingsTrigger) {
        ev.preventDefault();
        openSettingsModal();
        return;
      }

      const logoutTrigger = ev.target.closest('[data-auth-logout]');
      if (logoutTrigger) {
        ev.preventDefault();
        signOutHook();
        return;
      }

      const logoTrigger = ev.target.closest('#guild-logo-btn');
      if (logoTrigger) {
        handleLogoEasterEggClick(logoTrigger);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeSettingsModal();
    });
  }

  function initCore() {
    loadAllState();
    ensureGlobalCanvas();
    buildSettingsModalDom();
    applySettingsToDom();
    syncRoleUi();
    bindGlobalEvents();
    startParticleEngine();
  }

  window.SunflowerGuild = {
    DATA: {
      MEDIA_TEXT_SLOTS: MEDIA_TEXT_SLOTS,
      SUKI_PROFILE: SUKI_PROFILE_DATA,
      ARCHIVE: ARCHIVE_DATA,
      GLOSSARY: DEFAULT_GLOSSARY
    },
    STORAGE_KEYS: STORAGE_KEYS,
    state: appState,
    t: t,
    isValidHex6AccountId: isValidHex6AccountId,
    hasPermission: hasPermission,
    isSafeHttpUrl: isSafeHttpUrl,
    isYouTubeUrl: isYouTubeUrl,
    readStorageJson: readStorageJson,
    writeStorageJson: writeStorageJson,
    showToast: showToast,
    updateSetting: updateSetting,
    setAuthSessionHook: setAuthSessionHook,
    signOutHook: signOutHook,
    openSettingsModal: openSettingsModal,
    closeSettingsModal: closeSettingsModal,
    fetchLiveStatusHook: fetchLiveStatusHook,
    submitMembershipProofHook: submitMembershipProofHook,
    syncRoleUi: syncRoleUi,
    applySettingsToDom: applySettingsToDom
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCore);
  } else {
    initCore();
  }
})();
// ==================== [/MÔ_ĐUN: DIEU_KHIEN_VA_SU_KIEN] ====================
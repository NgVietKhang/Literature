/**
 * Danh sách 6 route chuẩn của ứng dụng theo Megaplan Ngữ văn 12 TP.HCM.
 */
export const NAV_GROUPS = [
  {
    id: 'knowledge',
    label: 'Kiến thức nền tảng',
    items: [
      {
        path: '/',
        label: 'Tổng quan Ma trận',
        section: 'Cẩm nang',
        icon: 'compass',
        statKey: null,
      },
      {
        path: '/dang-bai',
        label: 'Thư viện 20 Dạng',
        section: 'Kiến thức nền tảng',
        icon: 'book',
        statKey: 'lessonsCount',
      },
      {
        path: '/tieng-viet',
        label: 'Chuyên đề Tiếng Việt',
        section: 'Kiến thức nền tảng',
        icon: 'feather',
        statKey: 'vietnameseTopicsCount',
      },
    ],
  },
  {
    id: 'practice',
    label: 'Thực hành & Thi thử',
    items: [
      {
        path: '/de-mau',
        label: 'Phòng Soi Đề mẫu',
        section: 'Thực hành & Thi thử',
        icon: 'columns',
        statKey: 'examsCount',
      },
      {
        path: '/luyen-tap',
        label: 'Phòng Luyện tập',
        section: 'Thực hành & Thi thử',
        icon: 'pen',
        statKey: 'practiceTotal',
      },
      {
        path: '/on-cap-toc',
        label: 'Ôn cấp tốc',
        section: 'Thực hành & Thi thử',
        icon: 'clock',
        statKey: 'flashcardsCount',
      },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

export function resolveNavMeta(pathname) {
  if (!pathname || pathname === '/') {
    return ALL_NAV_ITEMS[0];
  }
  const match = ALL_NAV_ITEMS.find(
    (item) => item.path !== '/' && pathname.startsWith(item.path),
  );
  return match ?? ALL_NAV_ITEMS[0];
}

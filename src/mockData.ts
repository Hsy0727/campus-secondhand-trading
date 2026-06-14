import { Category, Product, Banner } from './types';

export const mockBanners: Banner[] = [
  {
    id: 1,
    image: '/src/assets/images/campus_banner_1_1781456237840.jpg',
    title: '毕业季大放水 🎓',
    subTitle: '学姐学长友情出，课本数码一网打尽',
    gradient: 'from-amber-400 to-orange-500'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&h=400&fit=crop',
    title: '极客数码专场 💻',
    subTitle: '二手电脑、iPad、机械键盘，全网超低价',
    gradient: 'from-indigo-500 to-purple-600'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&h=400&fit=crop',
    title: '学习资料必过神器 📚',
    subTitle: '附送手写高分笔记，期末不挂科指南',
    gradient: 'from-pink-500 to-rose-500'
  }
];

export const mockCategories: Category[] = [
  { id: 1, name: '手机数码', parentId: 0, icon: '📱', color: 'bg-indigo-50 border-indigo-100 text-indigo-600' },
  { id: 2, name: '电脑设备', parentId: 0, icon: '💻', color: 'bg-sky-50 border-sky-100 text-sky-600' },
  { id: 3, name: '考研教材', parentId: 0, icon: '📚', color: 'bg-emerald-50 border-emerald-100 text-emerald-600' },
  { id: 4, name: '运动户外', parentId: 0, icon: '⚽', color: 'bg-amber-50 border-amber-100 text-amber-600' },
  { id: 5, name: '服饰美妆', parentId: 0, icon: '👗', color: 'bg-rose-50 border-rose-100 text-rose-600' },
  { id: 6, name: '游戏生活', parentId: 0, icon: '🎮', color: 'bg-violet-50 border-violet-100 text-violet-600' },
  { id: 7, name: '代步骑行', parentId: 0, icon: '🛵', color: 'bg-orange-50 border-orange-100 text-orange-600' },
  { id: 8, name: '居家好物', parentId: 0, icon: '🏠', color: 'bg-teal-50 border-teal-100 text-teal-600' }
];

// Let's create subcategories for the product filtering tree
export const mockSubCategories: Category[] = [
  // Phone/Digital sub
  { id: 11, name: '苹果专区', parentId: 1, icon: '🍎' },
  { id: 12, name: '安卓手机', parentId: 1, icon: '🤖' },
  { id: 13, name: '耳机配件', parentId: 1, icon: '🎧' },
  // Computer sub
  { id: 21, name: '笔记本电脑', parentId: 2, icon: '💻' },
  { id: 22, name: '机械键盘', parentId: 2, icon: '⌨️' },
  { id: 23, name: '显示器', parentId: 2, icon: '🖥️' },
  // Books sub
  { id: 31, name: '考研政治/英语', parentId: 3, icon: '📝' },
  { id: 32, name: '专业课教材', parentId: 3, icon: '📓' },
  { id: 33, name: '文学小说', parentId: 3, icon: '📖' },
  // Sports sub
  { id: 41, name: '羽毛球/网球', parentId: 4, icon: '🏸' },
  { id: 42, name: '健身器材', parentId: 4, icon: '🏋️' },
  // Cosmetics sub
  { id: 51, name: '大牌彩妆', parentId: 5, icon: '💄' },
  { id: 52, name: '香水护肤', parentId: 5, icon: '🧴' },
  // Gaming sub
  { id: 61, name: 'Switch/PS5', parentId: 6, icon: '🎮' },
  { id: 62, name: '游戏周边', parentId: 6, icon: '🧸' },
  // Riding sub
  { id: 71, name: '电动车', parentId: 7, icon: '🛵' },
  { id: 72, name: '公路自行车', parentId: 7, icon: '🚲' },
  // Daily life sub
  { id: 81, name: '寝室小家电', parentId: 8, icon: '🔌' },
  { id: 82, name: '宿管阿姨推荐', parentId: 8, icon: '🧹' }
];

export const mockProducts: Product[] = [
  {
    id: 101,
    title: '【大四毕业急售】iPad Pro 11寸 M1芯片 256G 银色',
    description: '毕业带不起太多行李，低价出售。成色非常好，一直带壳贴膜使用，几乎没有划痕。附赠原装 Apple Pencil 二代 ＋ 绿联磁吸保护壳。爱护得极好，校内随时面交，配合验机。',
    price: 3699,
    originalPrice: 6599,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '松江校区三期公寓 4号楼',
    createdAt: '2026-06-12T14:30:00Z',
    viewCount: 342,
    categoryId: 1,
    seller: {
      name: '陈同学',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
      college: '媒体与传播学院',
      tag: '优秀毕业生 学姐',
      verified: true
    },
    condition: '95新',
    isUrgent: true,
    freeShipping: true,
    wantsCount: 48
  },
  {
    id: 102,
    title: '【期末不挂科】考研政治＋数学全套干货笔记 (附赠手写高分答卷)',
    description: '学姐亲自整理的考研黄金笔记，彩色油墨标记出10年真题考点，超级清晰。附赠24年肖秀荣精讲精练与四套卷，还有手写政治主观题模版。想要上岸的学弟学妹千万别错过！',
    price: 39,
    originalPrice: 280,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '燕园东区 宿管前台自提',
    createdAt: '2026-06-13T10:15:00Z',
    viewCount: 189,
    categoryId: 3,
    seller: {
      name: '李学姐',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
      college: '马克思主义学院',
      tag: '国奖获得者 学姐',
      verified: true
    },
    condition: '全新',
    isUrgent: false,
    freeShipping: true,
    wantsCount: 22
  },
  {
    id: 103,
    title: '九号电动车 Ninebot F90 国标锂电 (带牌带保险)',
    description: '自用了一年半的九号F90，续航超扎实。充满电跑50-60公里没有问题。车况完美，减震极佳，平时极少磕碰。附送两顶质量很好的防撞头盔、一件冬季厚挡风被、防盗手机支架和大锁。',
    price: 2450,
    originalPrice: 4899,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '大学城北校区 C3停车场',
    createdAt: '2026-06-14T02:00:00Z',
    viewCount: 512,
    categoryId: 7,
    seller: {
      name: '王师兄',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
      college: '软件研究所',
      tag: '骑行爱好者',
      verified: true
    },
    condition: '90新',
    isUrgent: true,
    freeShipping: false,
    wantsCount: 99
  },
  {
    id: 104,
    title: '罗技 G502 LIGHTSPEED 无线电竞鼠标 经典无双',
    description: '极客自用升级换代出的。按键清脆没有双击故障，灯光完好，带全套配重块、无线接收器和延长线。滚轮阻尼感非常好，支持无极滚动。校内随便找个食堂交易。',
    price: 199,
    originalPrice: 699,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527690718055-2df7ab151784?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '工学楼 B座 204实验室',
    createdAt: '2026-06-13T16:00:00Z',
    viewCount: 156,
    categoryId: 2,
    seller: {
      name: '刘童鞋',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
      college: '计算机科学与技术学院',
      tag: '全栈极客',
      verified: true
    },
    condition: '95新',
    isUrgent: false,
    freeShipping: true,
    wantsCount: 15
  },
  {
    id: 105,
    title: '任天堂 Switch 续航增强版 (国标) 附送两款卡带',
    description: '基本吃灰状态，没有划痕。全套原装配件都在（底座、握把、充电线、HDMI线）。手柄绝无漂移，已经贴了钢化膜，自送一个马力欧联名便携收纳硬包。附带卡带【马力欧奥德赛】和【塞尔达传说：荒野之息】。只支持校内面交哈。',
    price: 990,
    originalPrice: 2299,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '桃园宿舍 10号楼',
    createdAt: '2026-06-11T08:00:00Z',
    viewCount: 421,
    categoryId: 6,
    seller: {
      name: '张同学',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop',
      college: '机械工程学院',
      tag: '退坑玩家',
      verified: true
    },
    condition: '99新',
    isUrgent: true,
    freeShipping: false,
    wantsCount: 76
  },
  {
    id: 106,
    title: '雅诗兰黛 DW 持妆粉底液 #1C1 (九成新 仅试色)',
    description: '专柜入手的，色号買白了，只用过一次一泵，基本和全新的一样。泵头是自己另外配的也会一并送给你。保证正品，接受任何App验货，不真包退！适合冷白皮，校内自提。',
    price: 150,
    originalPrice: 420,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '紫荆公寓 7号楼',
    createdAt: '2026-06-14T01:10:00Z',
    viewCount: 94,
    categoryId: 5,
    seller: {
      name: '苏学姐',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
      college: '艺术学院设计系',
      tag: '超级爱美',
      verified: true
    },
    condition: '95新',
    isUrgent: false,
    freeShipping: false,
    wantsCount: 18
  },
  {
    id: 107,
    title: '高配公路自行车 适合校内日常代步或刷圈 绝美极速',
    description: '迪卡侬 RC100 XS码。适合身高155-170cm。非常轻便，变速顺滑，刹车灵敏。买来原本想跟着自行车协会社团刷圈的，最后还是选择了躺平... 平时都停在地下车库，没有淋过雨，几乎没有任何铁锈，车胎气很足！',
    price: 680,
    originalPrice: 1799,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '西区 15号宿舍楼下车架',
    createdAt: '2026-06-12T09:20:00Z',
    viewCount: 298,
    categoryId: 7,
    seller: {
      name: '赵同学',
      avatar: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=150&auto=format&fit=crop',
      college: '外国语学院',
      tag: '全能跑者',
      verified: true
    },
    condition: '90新',
    isUrgent: false,
    freeShipping: false,
    wantsCount: 35
  },
  {
    id: 108,
    title: '九新小米多功能迷你电煮锅 宿管阿姨查不到不掉电',
    description: '1.5L容量，带蒸屉，两档火力调节。重点是额定功率只有 600W，寝室限电完全不会跳闸，而且声音超级小！可以说是寝室偷吃火锅、煮泡面、蒸香肠的最佳神器，阿姨来查也方便收纳。',
    price: 29,
    originalPrice: 99,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop'
    ]),
    location: '中区 2号宿舍楼 C单元',
    createdAt: '2026-06-13T19:40:00Z',
    viewCount: 412,
    categoryId: 8,
    seller: {
      name: '杜同学',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop',
      college: '经济管理学院',
      tag: '美食小能手',
      verified: true
    },
    condition: '90新',
    isUrgent: true,
    freeShipping: false,
    wantsCount: 57
  }
];

export interface Category {
  id: number;
  name: string;
  parentId: number;
  icon: string;
  color?: string; // Pastel background color for badges
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  originalPrice?: number; // Added for Xianyu/RedBook bargain style
  images: string; // JSON string or raw string
  location: string;
  createdAt: string;
  viewCount: number;
  categoryId: number;
  seller: {
    name: string;
    avatar: string;
    college: string;
    tag?: string; // E.g. "大四学姐", "技术极客", "认证学生"
    verified: boolean;
  };
  condition?: string; // E.g. "全新", "99新", "95新", "85新"
  isUrgent?: boolean; // Urgent sale badge
  freeShipping?: boolean; // Free shipping badge
  wantsCount?: number; // Wants count like Xianyu "xxx人想要"
}

export interface Banner {
  id: number;
  image: string;
  title: string;
  subTitle?: string;
  gradient?: string;
}

export interface User {
  name: string;
  avatar: string;
  college: string;
  studentIdVerified: boolean;
  token?: string;
}

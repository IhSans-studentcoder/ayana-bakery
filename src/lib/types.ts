export type TableName = "Roles" | "Users" | "News" | "Products";

export interface RoleRecord {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: boolean | string;
  created_at: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: string;
  status: "active" | "inactive" | string;
  created_at: string;
  updated_at: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role_id: string;
  role_name: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface NewsRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: "draft" | "published" | string;
  author_id: string;
  created_at: string;
  updated_at: string;
}

export interface ProductRecord {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number | string;
  description: string;
  image_path: string;
  is_available: boolean | string;
  created_at: string;
  updated_at: string;
}

export interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
  roleId: string;
}

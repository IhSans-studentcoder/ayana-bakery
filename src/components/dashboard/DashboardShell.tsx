"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  NewsRecord,
  ProductRecord,
  RoleRecord,
  SafeUser,
} from "@/lib/types";
import UsersTab from "./UsersTab";
import RolesTab from "./RolesTab";
import ProductsTab from "./ProductsTab";
import NewsTab from "./NewsTab";
import PasswordTab from "./PasswordTab";

type TabId = "products" | "news" | "users" | "roles" | "security";

export default function DashboardShell({
  currentUser,
}: {
  currentUser: SafeUser;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("products");
  const [users, setUsers] = useState<SafeUser[]>([]);
  const [roles, setRoles] = useState<RoleRecord[]>([]);
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [news, setNews] = useState<NewsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [usersRes, rolesRes, productsRes, newsRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/roles"),
        fetch("/api/admin/products"),
        fetch("/api/admin/news"),
      ]);

      const [usersData, rolesData, productsData, newsData] = await Promise.all([
        usersRes.json(),
        rolesRes.json(),
        productsRes.json(),
        newsRes.json(),
      ]);

      if (!usersRes.ok || !rolesRes.ok || !productsRes.ok || !newsRes.ok) {
        setLoadError(
          usersData.error ||
            rolesData.error ||
            productsData.error ||
            newsData.error ||
            "Gagal memuat data dashboard."
        );
        return;
      }

      setUsers(usersData.users || []);
      setRoles(rolesData.roles || []);
      setProducts(productsData.products || []);
      setNews(newsData.news || []);
    } catch {
      setLoadError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const navItems: Array<{ id: TabId; label: string; icon: string }> = [
    { id: "products", label: "Produk Roti", icon: "bakery_dining" },
    { id: "news", label: "Berita & Info", icon: "article" },
    { id: "users", label: "Manajemen User", icon: "group" },
    { id: "roles", label: "Manajemen Role", icon: "admin_panel_settings" },
    { id: "security", label: "Ganti Password", icon: "lock" },
  ];

  return (
    <section className="w-full min-h-[calc(100vh-5rem)] bg-surface-container-low py-8 md:py-12">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        {/* Top Bar */}
        <div className="rounded-3xl bg-surface p-6 border border-outline-variant/30 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Dashboard Pengelola
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface mt-0.5">
              Selamat Datang, {currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              Kelola katalog roti, berita/info, akun pengguna, dan role akses dari satu
              tempat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container text-sm font-medium text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-lg">home</span>
              <span>Lihat Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-error-container text-on-error-container text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Security Reminder */}
        <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-on-surface">
            <span className="material-symbols-outlined text-primary text-xl shrink-0">
              shield
            </span>
            <span>
              <strong>Pengingat Keamanan:</strong> Jika masih menggunakan password awal{" "}
              <code>123456</code>, segera ganti melalui menu{" "}
              <strong>Ganti Password</strong> sebelum website dipublikasikan.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className="text-xs font-semibold text-primary underline shrink-0 self-start sm:self-auto"
          >
            Ganti Sekarang
          </button>
        </div>

        {/* Quick Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-surface border border-outline-variant/25 shadow-sm">
            <span className="text-xs text-on-surface-variant">Total Produk Roti</span>
            <p className="font-serif text-2xl font-bold text-primary mt-1">
              {products.length}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-outline-variant/25 shadow-sm">
            <span className="text-xs text-on-surface-variant">Berita &amp; Info</span>
            <p className="font-serif text-2xl font-bold text-primary mt-1">
              {news.length}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-outline-variant/25 shadow-sm">
            <span className="text-xs text-on-surface-variant">Total User</span>
            <p className="font-serif text-2xl font-bold text-primary mt-1">
              {users.length}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-surface border border-outline-variant/25 shadow-sm">
            <span className="text-xs text-on-surface-variant">Total Role</span>
            <p className="font-serif text-2xl font-bold text-primary mt-1">
              {roles.length}
            </p>
          </div>
        </div>

        {loadError && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-error-container text-on-error-container text-sm flex items-center justify-between gap-3"
          >
            <span>{loadError}</span>
            <button
              type="button"
              onClick={fetchAll}
              className="px-3 py-1.5 rounded-lg bg-surface text-on-surface text-xs font-semibold shrink-0"
            >
              Coba Lagi
            </button>
          </div>
        )}

        {/* Main Layout: Responsive Tabs + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar / Mobile Tabs */}
          <aside className="lg:col-span-3 rounded-3xl bg-surface p-3 border border-outline-variant/30 shadow-sm flex lg:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-primary-container text-on-primary-container shadow-sm"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Active Panel */}
          <div className="lg:col-span-9 rounded-3xl bg-surface-container-lowest p-5 sm:p-8 border border-outline-variant/30 shadow-sm">
            {activeTab === "products" && (
              <ProductsTab
                products={products}
                loading={loading}
                onRefresh={fetchAll}
              />
            )}
            {activeTab === "news" && (
              <NewsTab news={news} loading={loading} onRefresh={fetchAll} />
            )}
            {activeTab === "users" && (
              <UsersTab
                currentUserId={currentUser.id}
                users={users}
                roles={roles}
                loading={loading}
                onRefresh={fetchAll}
              />
            )}
            {activeTab === "roles" && (
              <RolesTab roles={roles} loading={loading} onRefresh={fetchAll} />
            )}
            {activeTab === "security" && <PasswordTab user={currentUser} />}
          </div>
        </div>
      </div>
    </section>
  );
}

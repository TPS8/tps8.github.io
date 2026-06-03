/**
 * Home / landing page.
 *
 * Mirrors the original hero section at qsj.netlify.app with background
 * imagery, title, subtitle, and navigation buttons using the shared
 * `IconButton` component instead of 7+ inline icon+text patterns.
 */

import { useNavigate } from "react-router-dom";
import { IconButton } from "../components";

const NAV_ITEMS = [
  { icon: "fa-solid fa-download", label: "资源下载", path: "/download" },
  { icon: "fa-solid fa-cart-shopping", label: "购买方式", path: "/download" },
  { icon: "fa-solid fa-rotate", label: "游戏更新", path: "/download" },
  { icon: "fa-solid fa-trophy", label: "封神榜", path: "/download" },
  { icon: "fa-solid fa-magnifying-glass", label: "封禁查询", path: "/download" },
  { icon: "fa-solid fa-comment-dots", label: "反馈问题", path: "/download" },
  { icon: "fa-solid fa-calendar", label: "官方活动", path: "/other" },
] as const;

export function Home() {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <h1 className="mb-4 text-4xl font-bold tracking-wide text-blue-400 md:text-5xl">
        老田杂货铺 基因觉醒
      </h1>
      <p className="mb-10 text-lg text-gray-300">
        探索最新资源，下载专属工具，觉醒你的战斗潜能
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {NAV_ITEMS.map(({ icon, label, path }) => (
          <IconButton
            key={label}
            icon={icon}
            label={label}
            onClick={() => navigate(path)}
          />
        ))}
      </div>
    </section>
  );
}

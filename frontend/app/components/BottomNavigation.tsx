"use client";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "TOP", icon: "/navigation/icon_TOP.png", path: "/categories" },
  { label: "マイフィルタ", icon: "/navigation/icon_filter.png" },
  { label: "商品を登録", icon: "/navigation/icon_camera.png", path: "/register-product" },
  { label: "プレミアム", icon: "/navigation/icon_premium.png", path: "/premium" },
];

type BottomNavigationProps = {
  onFilterClick?: () => void;
};

export default function BottomNavigation({ onFilterClick }: BottomNavigationProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full">
      <nav className="mx-auto max-w-[375px] bg-primary">
        <ul className="flex h-[88px]">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = pathname.startsWith(item.path);
            const isLast = idx === NAV_ITEMS.length - 1;
            const isFilter = item.label === "マイフィルタ";

            return (
              <li
                key={item.label}
                className={`flex-1 ${!isLast ? "border-r border-white/70 border-dashed" : ""}`}
              >
                <button
                  onClick={() => {
                    if (item.label === "マイフィルタ") {
                      onFilterClick?.();
                      return;
                    }
                    router.push(item.path!);
                  }}
                  className="flex h-full w-full flex-col items-center justify-center gap-1 text-white"
                >
                  {/* icon */}
                  <div className="flex h-[32px] items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={item.label}
                      width={item.icon.includes("icon_filter") ? 26 : 27}
                      height={item.icon.includes("icon_filter") ? 26 : 27}
                      priority
                      className={`
                        ${isActive ? "opacity-100" : "opacity-90"}
                        ${item.icon.includes("icon_filter") ? "" : "scale-[1.05]"}
                      `}
                    />
                  </div>
                  <span className="text-[12px] leading-none">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

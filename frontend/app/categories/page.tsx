import Header from "../components/Header";

export default function CategoriesPage() {
  const categories = [
    "加工食品（レトルト・缶詰など）",
    "調味料・オイル",
    "スイーツ・お菓子",
    "飲料",
    "パン・シリアル・穀物",
    "冷凍食品",
    "その他",
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      <Header />

      <main className="mx-auto max-w-[375px] px-4 py-6">
        {/* 検索フォーム */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="商品名で検索する🔍"
            className="flex-1 rounded-md border border-text-base bg-white px-3 py-2 text-sm text-text-base placeholder:text-text-base/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white">
            検索
          </button>
        </div>

        <h2 className="mt-6 text-center text-lg font-bold text-accent tracking-wide">
          商品カテゴリ
        </h2>

        {/* カテゴリ一覧 */}
        <div className="mt-4 rounded-lg bg-white px-4 py-2">
          {categories.map((category) => (
            <div
              key={category}
              className="flex items-center justify-between border-b border-dashed border-text-base py-3 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full bg-placeholder" />
                <span className="text-sm text-text-base">{category}</span>
              </div>
              <span className="text-sm text-text-base">{">"}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

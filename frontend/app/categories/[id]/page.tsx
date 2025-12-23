import Header from "../../components/Header";
import Link from "next/link";

const categories = [
  { id: 1, name: "加工食品" },
  { id: 2, name: "調味料・オイル" },
  { id: 3, name: "スイーツ・お菓子" },
  { id: 4, name: "飲料" },
  { id: 5, name: "パン・シリアル・穀物" },
  { id: 6, name: "冷凍食品" },
  { id: 7, name: "その他" },
];

// mockデータ
const products = [
  {
    id: 101,
    name: "国産野菜のこくうまシチュー",
    imageUrl: "/dummy.png",
  },
  {
    id: 102,
    name: "トマトたっぷりパスタソース",
    imageUrl: "/dummy.png",
  },
  {
    id: 103,
    name: "やさしい甘さのコーンスープ",
    imageUrl: "/dummy.png",
  },
  {
    id: 104,
    name: "無添加!お豆グラタン",
    imageUrl: "/dummy.png",
  },
];

export default async function CategoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;

  console.log("params.id:", resolvedParams.id);

  const categoryId = Number(resolvedParams.id);
  console.log("categoryId:", categoryId);

  const category = categories.find((category) => category.id === categoryId);
  console.log("category:", category);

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
        <h1 className="mt-4 mb-4 text-lg font-bold text-center text-accent">
          {category ? category.name : "該当するカテゴリがありません"}
        </h1>
        {/* 商品一覧 */}
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="flex flex-col items-center gap-2 rounded-lg bg-white p-3 active:opacity-80"
            >
              <div className="h-24 w-full rounded bg-placeholder" />
              <p className="text-center text-sm text-text-base">{product.name}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

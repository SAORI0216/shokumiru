import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/user-filters
 * body:
 * {
 *   filter_name: string,
 *   filters: {
 *     egg: boolean,
 *     milk: boolean,
 *     ...
 *   }
 * }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { filter_name, filters } = body;

    if (!filter_name || !filters) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    /**
     * 🔽 ここで本来やること
     *
     * 1. 認証（firebase_uid を取得）
     * 2. firebase_uid → users.id を取得
     * 3. user_filters に UPSERT
     */

    console.log("📥 受信したフィルタ名:", filter_name);
    console.log("📥 受信したフィルタ内容:", filters);

    // --- 仮成功レスポンス ---
    return NextResponse.json({ message: "user filter saved" }, { status: 200 });
  } catch (error) {
    console.error("❌ user-filters error:", error);

    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

import "./globals.css";
import { Noto_Sans_JP } from "next/font/google";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.className} min-h-screen`}>
        {/* アプリ共通の横幅 */}
        <div className="mx-auto max-w-[375px]">{children}</div>
      </body>
    </html>
  );
}

/* === 2026修改開始：修正 Footer 引入語法，與元件對齊 === */
import { Navigation } from "@/components/navigation"
import { FloatingBookingButton } from "@/components/floating-booking-button"
import Footer from "@/components/footer" // 🟢 關鍵修正：移除大括號，完美對齊預設導出！
import { HeroSection } from "@/components/home/hero-section"
import { TravelProposals } from "@/components/home/travel-proposals"
import { RoomGrid } from "@/components/home/room-grid"
import { DailyMoments } from "@/components/home/daily-moments"
import { AboutMeishiou } from "@/components/home/about-meishiou" 

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      
      {/* 🟢 照片牆區塊：順利移到內容區塊的第一段 */}
      <DailyMoments />
      
      <TravelProposals />
      
      <RoomGrid />
      
      {/* 🟢 原處位置：後半段的「關於米修與房間故事介紹」 */}
      <AboutMeishiou />
      
      {/* 環保守護宣言：完整 HTML 文字，預設收合 */}
      <section aria-labelledby="green-living-title" className="mx-auto max-w-7xl px-6 py-8">
        <details className="rounded-xl border border-border bg-secondary/30 p-5 md:p-6">
          <summary className="cursor-pointer text-primary font-semibold">
            <h2 id="green-living-title" className="inline text-base md:text-lg">
              環保守護宣言｜與水共生，與綠共榮
            </h2>
          </summary>
          <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
            <p>在安農溪、柯林湧泉畔，我們邀請您，一起用生活守護地球。</p>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-foreground">我們的綠色行動</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>提供可重複使用的碗盤、杯具及餐具</li>
                  <li>提供飲用水，鼓勵自備環保水瓶</li>
                  <li>提供大包裝沐浴清潔用品</li>
                  <li>響應綠色旅遊，享專屬續住優惠</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">一起實踐源頭減量</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>不提供各式免洗餐具（含保麗龍、塑膠及紙製餐具）</li>
                  <li>不主動提供一次用牙刷、牙膏、梳子、刮鬍刀等個人衛生用品</li>
                  <li>不提供瓶裝飲用水</li>
                  <li>綠色旅遊享優惠，續住期間不進行房務整潔及更換床單、被套及毛巾(若有特殊需求請洽米修)</li>
                </ul>
              </div>
            </div>
            <p>減少一次用產品，讓資源不再用過即丟；減少不必要的洗滌，節省水資源與能源。</p>
            <p>多一分自備與重複使用，就少一分自然的負擔。</p>
            <p>謝謝來到米修B&B的每一位旅人，與我們攜手守護地球、珍愛柯林！</p>
            <a href="/images/green-living.webp" target="_blank" rel="noopener noreferrer" className="inline-block text-primary underline underline-offset-4">
              查看環保守護宣言海報（另開分頁）
            </a>
          </div>
        </details>
      </section>

      <Footer />
      <FloatingBookingButton />
    </main>
  )
}
/* === 2026修改結束 === */
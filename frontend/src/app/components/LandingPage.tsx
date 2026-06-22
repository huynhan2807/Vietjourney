import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  Compass,
  Map,
  Navigation,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../lib/utils";

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-hidden bg-background text-foreground">
      <LandingNav onGetStarted={onGetStarted} onLogin={onLogin} />
      <HeroSection onGetStarted={onGetStarted} />
      <LogoMarquee />
      <FeaturesSection />
      <StatsSection />
      <HowItWorksSection />
      <CtaSection onGetStarted={onGetStarted} />
      <LandingFooter />
    </main>
  );
}

/* ─── Navbar ─────────────────────────────────────────────── */

function LandingNav({
  onGetStarted,
  onLogin,
}: {
  onGetStarted: () => void;
  onLogin: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-card/90 shadow-[0_1px_0_var(--border),0_8px_32px_oklch(0.22_0.02_270_/_0.1)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-[13px] bg-primary text-primary-foreground shadow-[0_6px_16px_oklch(0.515_0.22_277_/_0.28)]">
            <Navigation className="size-5" />
          </span>
          <span className="text-lg font-bold text-foreground">VietJourney</span>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {["Tính năng", "Cách dùng", "Cộng đồng"].map((item) => (
            <button
              key={item}
              type="button"
              className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLogin}
            className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={onGetStarted}
            className="flex h-9 items-center gap-2 rounded-[11px] bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_4px_14px_oklch(0.515_0.22_277_/_0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_22px_oklch(0.515_0.22_277_/_0.38)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            Bắt đầu
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────── */

function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 pb-20 pt-28">
      {/* Gradient bg blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="landing-blob-1 absolute -left-40 -top-40 size-[680px] rounded-full bg-[radial-gradient(circle,oklch(0.68_0.15_285_/_0.22),transparent_70%)]" />
        <div className="landing-blob-2 absolute -right-32 top-1/4 size-[520px] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.22_260_/_0.18),transparent_70%)]" />
        <div className="landing-blob-3 absolute bottom-0 left-1/2 size-[440px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.18_275_/_0.14),transparent_70%)]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px,transparent 1px),linear-gradient(90deg,var(--foreground) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="landing-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-semibold text-primary [animation-delay:0ms]">
          <Sparkles className="size-3.5" />
          Lập kế hoạch du lịch thông minh
        </div>

        {/* Headline */}
        <h1 className="landing-fade-up text-balance text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-foreground [animation-delay:80ms] sm:text-6xl lg:text-7xl">
          Khám phá Việt Nam
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[oklch(0.68_0.19_285)] via-[oklch(0.55_0.24_268)] to-[oklch(0.52_0.22_252)] bg-clip-text text-transparent">
              theo cách của bạn
            </span>
            <svg
              aria-hidden
              className="absolute -bottom-1.5 left-0 w-full"
              viewBox="0 0 300 8"
              preserveAspectRatio="none"
            >
              <path
                d="M2 5.5 C 60 2, 120 7, 180 4 S 260 2, 298 5.5"
                fill="none"
                stroke="url(#underline-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="underline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="oklch(0.68 0.19 285)" />
                  <stop offset="100%" stopColor="oklch(0.52 0.22 252)" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="landing-fade-up mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
          Lưu địa điểm yêu thích, kéo thả vào lịch trình, chia sẻ với bạn bè — tất cả trong một
          không gian gọn nhẹ dành riêng cho du lịch Việt Nam.
        </p>

        {/* CTA buttons */}
        <div className="landing-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:240ms]">
          <button
            type="button"
            onClick={onGetStarted}
            className="group flex h-12 items-center gap-2 rounded-[14px] bg-primary px-6 text-base font-semibold text-primary-foreground shadow-[0_8px_28px_oklch(0.515_0.22_277_/_0.34)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_oklch(0.515_0.22_277_/_0.42)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            Bắt đầu miễn phí
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            className="flex h-12 items-center gap-2 rounded-[14px] border border-border bg-card/60 px-6 text-base font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <Compass className="size-4 text-primary" />
            Khám phá ngay
          </button>
        </div>

        {/* Trust note */}
        <p className="landing-fade-up mt-8 text-sm text-muted-foreground [animation-delay:320ms]">
          Miễn phí hoàn toàn &middot; Không cần thẻ tín dụng &middot; Hàng ngàn địa điểm thực tế
        </p>

        {/* App preview card */}
        <div className="landing-fade-up mx-auto mt-14 [animation-delay:420ms]">
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute -inset-px rounded-[24px] bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />
            <div className="relative overflow-hidden rounded-[24px] border border-border/60 bg-card shadow-[0_32px_80px_oklch(0.22_0.02_270_/_0.22)]">
              {/* Mock app header */}
              <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-5 py-3.5">
                <span className="size-3 rounded-full bg-destructive/60" />
                <span className="size-3 rounded-full bg-amber-400/60" />
                <span className="size-3 rounded-full bg-emerald-400/60" />
                <span className="mx-auto rounded-md border border-border/80 bg-background px-3 py-0.5 text-xs text-muted-foreground">
                  vietjourney.app
                </span>
              </div>

              {/* Mock app content */}
              <div className="grid grid-cols-[220px_1fr] bg-background">
                {/* Sidebar mock */}
                <div className="hidden border-r border-border/50 bg-card/60 p-4 sm:block">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-[10px] bg-primary text-primary-foreground">
                      <Navigation className="size-4" />
                    </span>
                    <span className="text-sm font-bold">VietJourney</span>
                  </div>
                  {[
                    { icon: Compass, label: "Khám phá" },
                    { icon: Map, label: "Chuyến đi", active: true },
                    { icon: Users, label: "Cộng đồng" },
                  ].map(({ icon: Icon, label, active }) => (
                    <div
                      key={label}
                      className={cn(
                        "mb-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium",
                        active
                          ? "bg-accent text-primary"
                          : "text-muted-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>

                {/* Main content mock */}
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">Chuyến đi Đà Nẵng</span>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      4 ngày
                    </span>
                  </div>
                  {[
                    { day: "Ngày 1", place: "Bãi biển Mỹ Khê", tag: "Bãi biển", tagColor: "blue" },
                    { day: "Ngày 2", place: "Cầu Rồng & Phố cổ Hội An", tag: "Di tích", tagColor: "amber" },
                    { day: "Ngày 3", place: "Bà Nà Hills – Cầu Vàng", tag: "Danh lam", tagColor: "green" },
                  ].map(({ day, place, tag, tagColor }) => (
                    <div
                      key={day}
                      className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-[10px] font-bold text-primary">
                        {day.replace("Ngày ", "")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-foreground">{place}</p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">{tag}</p>
                      </div>
                      <div
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          tagColor === "blue" && "bg-blue-100 text-blue-700",
                          tagColor === "amber" && "bg-amber-100 text-amber-700",
                          tagColor === "green" && "bg-emerald-100 text-emerald-700",
                        )}
                      >
                        {tag}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 rounded-xl border border-dashed border-primary/30 bg-primary/[0.04] px-3 py-2.5 text-xs font-medium text-primary">
                    <span className="text-base leading-none">+</span>
                    Thêm địa điểm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Marquee ─────────────────────────────────────────────── */

const destinations = [
  "Hà Nội",
  "Hội An",
  "Đà Nẵng",
  "Hồ Chí Minh",
  "Nha Trang",
  "Đà Lạt",
  "Sa Pa",
  "Phú Quốc",
  "Huế",
  "Ninh Bình",
  "Cần Thơ",
  "Mũi Né",
  "Hạ Long",
  "Kon Tum",
  "Buôn Ma Thuột",
];

function LogoMarquee() {
  const doubled = [...destinations, ...destinations];

  return (
    <section className="overflow-hidden border-y border-border/60 bg-muted/30 py-5">
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Hàng ngàn địa điểm trên khắp Việt Nam
      </p>
      <div className="relative flex select-none">
        <div className="landing-marquee flex shrink-0 gap-8 pr-8">
          {doubled.map((dest, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 text-sm font-semibold text-muted-foreground/70"
            >
              <span className="size-1.5 rounded-full bg-primary/50" />
              {dest}
            </span>
          ))}
        </div>
        <div aria-hidden className="landing-marquee flex shrink-0 gap-8 pr-8">
          {doubled.map((dest, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 text-sm font-semibold text-muted-foreground/70"
            >
              <span className="size-1.5 rounded-full bg-primary/50" />
              {dest}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ───────────────────────────────────────────── */

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

const features: Feature[] = [
  {
    icon: Bookmark,
    title: "Lưu địa điểm yêu thích",
    description:
      "Duyệt hàng ngàn địa điểm thực tế được cập nhật liên tục — lưu vào danh sách chỉ bằng một chạm và tổ chức theo chuyến đi.",
    gradient: "from-[oklch(0.68_0.19_285_/_0.15)] to-transparent",
  },
  {
    icon: CalendarDays,
    title: "Tạo lịch trình dễ dàng",
    description:
      "Kéo thả địa điểm từ danh sách vào bảng lịch trình theo ngày. Xem gợi ý thứ tự tham quan thông minh từ hệ thống.",
    gradient: "from-[oklch(0.62_0.22_268_/_0.15)] to-transparent",
  },
  {
    icon: Map,
    title: "Bản đồ tương tác",
    description:
      "Visualize toàn bộ lịch trình trên bản đồ. Xem khoảng cách, tuyến đường và điểm tham quan lân cận ngay trong ứng dụng.",
    gradient: "from-[oklch(0.6_0.18_252_/_0.15)] to-transparent",
  },
  {
    icon: Sparkles,
    title: "Gợi ý cá nhân hóa",
    description:
      "Hệ thống học từ những nơi bạn đã lưu và tham quan, từ đó gợi ý địa điểm phù hợp với sở thích riêng của bạn.",
    gradient: "from-[oklch(0.72_0.16_292_/_0.15)] to-transparent",
  },
  {
    icon: Users,
    title: "Cộng đồng du lịch",
    description:
      "Chia sẻ lịch trình, đọc review thực tế từ những người đã đến và kết nối với cộng đồng yêu du lịch Việt Nam.",
    gradient: "from-[oklch(0.65_0.2_260_/_0.15)] to-transparent",
  },
  {
    icon: Compass,
    title: "Dữ liệu địa điểm thực",
    description:
      "Kho dữ liệu địa điểm ăn uống, tham quan và hoạt động trên khắp Việt Nam — cập nhật liên tục từ nhiều nguồn.",
    gradient: "from-[oklch(0.58_0.24_270_/_0.15)] to-transparent",
  },
];

function FeaturesSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          badge="Tính năng"
          title="Mọi thứ bạn cần cho chuyến đi"
          subtitle="Từ việc khám phá địa điểm đến lập kế hoạch chi tiết — VietJourney có tất cả trong một ứng dụng."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 60}ms` }}
      className={cn(
        "group relative overflow-hidden rounded-[22px] border border-border/70 bg-card p-6 transition-all duration-700",
        "hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_20px_48px_oklch(0.22_0.02_270_/_0.12)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      {/* Gradient top-left glow */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          feature.gradient,
        )}
      />

      <div className="relative z-10">
        <div className="flex size-11 items-center justify-center rounded-[14px] bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
          <feature.icon className="size-5" />
        </div>
        <h3 className="mt-5 text-base font-bold text-foreground">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

/* ─── Stats ──────────────────────────────────────────────── */

const stats = [
  { value: "10k+", label: "Địa điểm" },
  { value: "63", label: "Tỉnh thành" },
  { value: "5k+", label: "Người dùng" },
  { value: "4.9", label: "Đánh giá" },
];

function StatsSection() {
  return (
    <section className="relative px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary via-[oklch(0.48_0.23_265)] to-[oklch(0.42_0.2_252)] p-px shadow-[0_24px_60px_oklch(0.515_0.22_277_/_0.38)]">
          <div className="relative rounded-[27px] bg-gradient-to-br from-primary/95 to-[oklch(0.42_0.2_252)/0.95] px-8 py-10">
            {/* Background texture */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[27px] opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="relative grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <CountUp
                    target={value}
                    className="text-4xl font-bold text-white sm:text-5xl"
                  />
                  <p className="mt-1.5 text-sm font-medium text-white/72">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CountUp({ target, className }: { target: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState("0");
  const [triggered, setTriggered] = useState(false);

  const numericMatch = target.match(/^(\d+(?:\.\d+)?)(.*)/);
  const numericValue = numericMatch ? parseFloat(numericMatch[1]) : null;
  const suffix = numericMatch ? numericMatch[2] : "";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (!triggered || numericValue === null) return;

    const duration = 1400;
    const start = performance.now();
    const isFloat = numericValue % 1 !== 0;

    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericValue! * eased;
      setDisplayed(
        isFloat
          ? current.toFixed(1) + suffix
          : Math.round(current) + suffix,
      );
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }, [triggered, numericValue, suffix]);

  if (numericValue === null) {
    return <span ref={ref} className={className}>{target}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}

/* ─── How It Works ───────────────────────────────────────── */

const steps = [
  {
    num: "01",
    title: "Khám phá địa điểm",
    description:
      "Duyệt kho địa điểm ăn uống, tham quan và hoạt động trên toàn quốc. Lọc theo tỉnh thành, loại hình và khoảng cách.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Lưu vào danh sách",
    description:
      "Nhấn lưu để thêm địa điểm vào danh sách cá nhân. Tạo nhiều danh sách cho từng chuyến đi khác nhau.",
    icon: Bookmark,
  },
  {
    num: "03",
    title: "Tạo lịch trình",
    description:
      "Kéo địa điểm từ danh sách vào bảng lịch theo ngày. Sắp xếp thứ tự, xem gợi ý tuyến đường và chia sẻ với bạn bè.",
    icon: CalendarDays,
  },
];

function HowItWorksSection() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          badge="Cách dùng"
          title="Chỉ 3 bước đơn giản"
          subtitle="Từ ý tưởng đến lịch trình hoàn chỉnh — nhanh chóng, trực quan và không cần đăng ký để bắt đầu."
        />

        <div className="relative mt-14">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute left-[calc(50%-1px)] top-12 hidden h-[calc(100%-96px)] w-0.5 bg-gradient-to-b from-primary/30 via-primary/60 to-primary/30 lg:block"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={cn(
        "group relative overflow-hidden rounded-[24px] border border-border/70 bg-card p-7 transition-all duration-700",
        "hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_24px_52px_oklch(0.22_0.02_270_/_0.13)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
      )}
    >
      <div className="absolute right-4 top-4 text-6xl font-black text-primary/[0.07]">
        {step.num}
      </div>

      <div className="relative">
        <div className="flex size-12 items-center justify-center rounded-[16px] bg-gradient-to-br from-primary/20 to-primary/8 text-primary ring-1 ring-primary/15 transition-transform duration-300 group-hover:scale-105">
          <step.icon className="size-6" />
        </div>
        <h3 className="mt-5 text-base font-bold text-foreground">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>
    </div>
  );
}

/* ─── CTA ────────────────────────────────────────────────── */

function CtaSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative overflow-hidden rounded-[32px] border border-border/70 bg-card px-8 py-14 shadow-[0_24px_64px_oklch(0.22_0.02_270_/_0.1)]">
          {/* Background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]"
          >
            <div className="absolute -left-20 -top-20 size-72 rounded-full bg-[radial-gradient(circle,oklch(0.68_0.15_285_/_0.18),transparent_70%)]" />
            <div className="absolute -right-20 bottom-0 size-64 rounded-full bg-[radial-gradient(circle,oklch(0.55_0.22_260_/_0.14),transparent_70%)]" />
          </div>

          <div className="relative z-10">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-[18px] bg-primary/10 text-primary ring-1 ring-primary/20">
              <Navigation className="size-7" />
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Sẵn sàng bắt đầu
              <br />
              <span className="bg-gradient-to-r from-[oklch(0.68_0.19_285)] to-[oklch(0.52_0.22_252)] bg-clip-text text-transparent">
                hành trình của bạn?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Đăng ký miễn phí và bắt đầu lưu những địa điểm ước mơ ngay hôm nay.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onGetStarted}
                className="group flex h-12 items-center gap-2 rounded-[14px] bg-primary px-7 text-base font-semibold text-primary-foreground shadow-[0_8px_28px_oklch(0.515_0.22_277_/_0.34)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_oklch(0.515_0.22_277_/_0.42)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                Tạo tài khoản miễn phí
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                className="h-12 rounded-[14px] px-7 text-base font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                onClick={onGetStarted}
              >
                Dùng không cần đăng ký
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */

function LandingFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/20 px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-[9px] bg-primary text-primary-foreground">
            <Navigation className="size-3.5" />
          </span>
          <span className="text-sm font-bold text-foreground">VietJourney</span>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          &copy; 2024 VietJourney. Travel planner for Vietnam.
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <button type="button" className="transition-colors hover:text-foreground">
            Điều khoản
          </button>
          <button type="button" className="transition-colors hover:text-foreground">
            Bảo mật
          </button>
          <button type="button" className="transition-colors hover:text-foreground">
            Liên hệ
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ─── Section Header ─────────────────────────────────────── */

function SectionHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "mx-auto max-w-2xl text-center transition-all duration-700",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-xs font-semibold text-primary">
        {badge}
      </div>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-muted-foreground leading-relaxed">{subtitle}</p>
    </div>
  );
}

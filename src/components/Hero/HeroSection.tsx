/**
 * Hero section trang chủ: tiêu đề gradient, icon trôi nổi bằng CSS animation
 * (chạy trên GPU nên rất mượt), 2 nút CTA và dải số liệu tạo niềm tin.
 */
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { QrCode, Search, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { MascotSalute, MascotWave } from '../common/PoliceMascot';
import { UNIT } from '../../utils/constants';

/** Số liệu ngắn gọn giúp người dân yên tâm sử dụng */
const STATS = [
  { value: '24/7', label: 'Tiếp nhận trực tuyến' },
  { value: '4 nhóm', label: 'AI phân loại tự động' },
  { value: '1 phút', label: 'Gửi ý kiến nhanh gọn' },
];

/** Các icon trang trí trôi nổi phía trên hero (ẩn trên mobile để gọn gàng) */
const FLOATERS = [
  { Icon: ShieldCheck, position: 'left-[7%] top-[18%]', delay: '0s' },
  { Icon: QrCode, position: 'right-[9%] top-[22%]', delay: '1.4s' },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-primary-100 via-emerald-50 to-secondary-50 dark:from-slate-900 dark:via-slate-900 dark:to-secondary-500/20"
      aria-labelledby="hero-title"
    >
      {/* Pattern hình học subtle */}
      <div className="hero-pattern absolute inset-0" aria-hidden />
      {/* Vòng sáng trang trí bằng radial-gradient — nhìn như blur nhưng KHÔNG dùng
          bộ lọc GPU (filter blur cực tốn trên card đồ hoạ tích hợp đời cũ) */}
      <div
        className="absolute -right-24 -top-24 h-96 w-96"
        style={{ background: 'radial-gradient(circle, rgba(5,150,105,0.16) 0%, transparent 65%)' }}
        aria-hidden
      />
      <div
        className="absolute -bottom-24 -left-24 h-96 w-96"
        style={{ background: 'radial-gradient(circle, rgba(30,58,95,0.14) 0%, transparent 65%)' }}
        aria-hidden
      />

      {/* Icon trôi nổi — CSS animation thuần, chạy trên compositor */}
      {FLOATERS.map(({ Icon, position, delay }, idx) => (
        <span
          key={idx}
          style={{ animationDelay: delay }}
          className={`glass absolute hidden h-12 w-12 animate-float items-center justify-center rounded-2xl text-primary-600 will-change-transform dark:text-primary-300 md:flex ${position}`}
          aria-hidden
        >
          <Icon className="h-5 w-5" />
        </span>
      ))}

      {/* 2 chú công an mini đứng 2 bên hero (chỉ hiện màn hình rộng) */}
      <div
        className="absolute bottom-4 left-[4%] hidden animate-float will-change-transform lg:block"
        style={{ animationDelay: '0.5s' }}
        aria-hidden
      >
        <div className="relative">
          <span className="absolute -top-8 left-16 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-xs font-bold text-primary-700 shadow-soft dark:bg-slate-800 dark:text-primary-300">
            Chào bà con! 👋
          </span>
          <MascotSalute className="h-36 w-auto" />
        </div>
      </div>
      <div
        className="absolute bottom-4 right-[4%] hidden animate-float will-change-transform lg:block"
        style={{ animationDelay: '1.9s' }}
        aria-hidden
      >
        <MascotWave className="h-36 w-auto" />
      </div>

      <div className="container-page relative py-16 text-center sm:py-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full glass px-4 py-1.5 text-xs font-semibold text-primary-700 dark:text-primary-300">
            <Sparkles className="h-3.5 w-3.5 text-accent-500" aria-hidden />
            {UNIT.name} — Vì nước quên thân, vì dân phục vụ
          </span>

          <h1
            id="hero-title"
            className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl"
          >
            <span className="text-gradient">HỘP THƯ AN NINH SỐ</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            Tiếp nhận ý kiến công dân thông minh với AI — gửi trong 1 phút, theo dõi tiến độ mọi lúc.
          </p>

          {/* 2 nút CTA chính */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/gui-y-kien"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-7 py-3.5 text-base font-semibold text-white shadow-soft transition-transform will-change-transform hover:-translate-y-0.5 sm:w-auto"
            >
              <Send className="h-5 w-5 transition-transform group-hover:-rotate-12" aria-hidden />
              Gửi ý kiến ngay
            </Link>
            <Link
              to="/tra-cuu"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondary-500 to-secondary-600 px-7 py-3.5 text-base font-semibold text-white shadow-soft transition-transform will-change-transform hover:-translate-y-0.5 sm:w-auto"
            >
              <Search className="h-5 w-5 transition-transform group-hover:scale-110" aria-hidden />
              Tra cứu kết quả
            </Link>
          </div>

          {/* Dải số liệu */}
          <div className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-3">
            {STATS.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.12 }}
                className="glass rounded-2xl px-2 py-3.5"
              >
                <p className="text-lg font-extrabold text-primary-700 dark:text-primary-300 sm:text-xl">{s.value}</p>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Cam kết */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-primary-500" aria-hidden />
            Thông tin người gửi được bảo mật theo quy định pháp luật
          </div>
        </motion.div>
      </div>
    </section>
  );
}

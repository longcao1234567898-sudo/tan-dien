/**
 * Footer: thông tin đơn vị, liên kết nhanh, liên hệ, mạng xã hội.
 */
import { Link } from 'react-router-dom';
import { Facebook, Globe, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { NAV_LINKS, UNIT } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-secondary-500 text-slate-200 dark:border-slate-800">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Đơn vị */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Shield className="h-4 w-4 text-accent-500" aria-hidden />
            </span>
            <span className="text-sm font-extrabold tracking-wide text-white">HỘP THƯ AN NINH SỐ</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            Nền tảng tiếp nhận, phân loại và xử lý ý kiến công dân bằng AI của {UNIT.name}.
          </p>
        </div>

        {/* Liên kết nhanh */}
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Liên kết nhanh</h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-slate-300 transition hover:text-accent-500">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Chính sách */}
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Thông tin</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/gioi-thieu" className="text-slate-300 transition hover:text-accent-500">
                Chính sách bảo mật
              </Link>
            </li>
            <li>
              <Link to="/gioi-thieu" className="text-slate-300 transition hover:text-accent-500">
                Hướng dẫn sử dụng
              </Link>
            </li>
            <li>
              <Link to="/gioi-thieu" className="text-slate-300 transition hover:text-accent-500">
                Liên hệ
              </Link>
            </li>
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Liên hệ</h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              {UNIT.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              {UNIT.hotline} — Khẩn cấp: {UNIT.emergency}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-accent-500" aria-hidden />
              {UNIT.email}
            </li>
          </ul>
          <div className="mt-4 flex gap-2">
            <a
              href={UNIT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fanpage Facebook Công an thị xã Tân Châu"
              className="rounded-lg bg-white/10 p-2 transition hover:bg-accent-500 hover:text-secondary-500"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={UNIT.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website Công an tỉnh An Giang"
              className="rounded-lg bg-white/10 p-2 transition hover:bg-accent-500 hover:text-secondary-500"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {UNIT.name}. Dữ liệu công dân được bảo mật theo quy định pháp luật.
      </div>
    </footer>
  );
}

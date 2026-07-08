/**
 * Bộ nhân vật "chú công an mini" vẽ bằng SVG thuần — không dùng ảnh, không filter,
 * mọi chuyển động (vẫy tay, chớp mắt) đều là transform CSS chạy trên GPU nên rất nhẹ.
 * Các tư thế: chào điều lệnh, vẫy tay, cầm kính lúp (tra cứu), giơ tay ăn mừng, và đầu (avatar).
 */

interface MascotProps {
  className?: string;
}

/** Phần đầu dùng chung: mặt, mũ kê-pi sao vàng, mắt chớp, má hồng, miệng cười */
function Head() {
  return (
    <>
      {/* Mặt + tai */}
      <ellipse cx="60" cy="62" rx="31" ry="30" fill="#FFDCB8" />
      <circle cx="27" cy="64" r="5" fill="#FFDCB8" />
      <circle cx="93" cy="64" r="5" fill="#FFDCB8" />
      {/* Mũ kê-pi: thân xanh, viền đỏ, lưỡi trai, sao vàng trên nền đỏ */}
      <ellipse cx="60" cy="38" rx="34" ry="20" fill="#1B5E20" />
      <rect x="25" y="44" width="70" height="9" rx="4.5" fill="#C62828" />
      <path d="M30 53 Q60 63 90 53 L90 58 Q60 68 30 58 Z" fill="#123E16" />
      <circle cx="60" cy="34" r="7" fill="#C62828" />
      <path d="M60 28.5 l1.9 3.7 4.1 .6 -3 2.9 .7 4.1 -3.7 -1.9 -3.7 1.9 .7 -4.1 -3 -2.9 4.1 -.6 Z" fill="#FDD835" />
      {/* Mắt chớp định kỳ */}
      <g className="animate-blink" style={{ transformOrigin: '60px 68px' }}>
        <circle cx="48" cy="68" r="3.6" fill="#263238" />
        <circle cx="72" cy="68" r="3.6" fill="#263238" />
        <circle cx="49.3" cy="66.8" r="1.1" fill="#fff" />
        <circle cx="73.3" cy="66.8" r="1.1" fill="#fff" />
      </g>
      {/* Má hồng + miệng cười */}
      <circle cx="39" cy="76" r="4" fill="#FFAB91" opacity=".55" />
      <circle cx="81" cy="76" r="4" fill="#FFAB91" opacity=".55" />
      <path d="M52 80 Q60 86 68 80" stroke="#B45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  );
}

/** Thân người dùng chung: áo xanh cổ đỏ, cúc và thắt lưng vàng, quần sẫm, giày đen */
function Body() {
  return (
    <>
      <rect x="42" y="92" width="36" height="32" rx="11" fill="#2E7D32" />
      <path d="M54 92 L60 100 L66 92 Z" fill="#E8F5E9" />
      <path d="M50 92 l6 0 -4 6 Z" fill="#C62828" />
      <path d="M70 92 l-6 0 4 6 Z" fill="#C62828" />
      <circle cx="60" cy="107" r="1.8" fill="#FDD835" />
      <circle cx="60" cy="114" r="1.8" fill="#FDD835" />
      <rect x="42" y="120" width="36" height="6" fill="#123E16" />
      <rect x="56.5" y="121" width="7" height="4" rx="1" fill="#FDD835" />
      <rect x="47.5" y="126" width="10" height="20" rx="5" fill="#1B4020" />
      <rect x="62.5" y="126" width="10" height="20" rx="5" fill="#1B4020" />
      <ellipse cx="52.5" cy="148" rx="8" ry="4.5" fill="#263238" />
      <ellipse cx="67.5" cy="148" rx="8" ry="4.5" fill="#263238" />
    </>
  );
}

/** Cánh tay buông (trái/phải) */
function RestArm({ side }: { side: 'left' | 'right' }) {
  const x = side === 'left' ? 33 : 78;
  const handX = side === 'left' ? 37.5 : 82.5;
  return (
    <>
      <rect x={x} y="96" width="9" height="24" rx="4.5" fill="#2E7D32" />
      <circle cx={handX} cy="121" r="4.2" fill="#FFDCB8" />
    </>
  );
}

/** Ngôi sao lấp lánh trang trí */
function Sparkle({ x, y, delay = '0s' }: { x: number; y: number; delay?: string }) {
  return (
    <path
      d={`M${x} ${y} l1.8 4.4 4.4 1.8 -4.4 1.8 -1.8 4.4 -1.8 -4.4 -4.4 -1.8 4.4 -1.8 Z`}
      fill="#FDD835"
      className="animate-pulse"
      style={{ animationDelay: delay }}
    />
  );
}

/** Chú công an chào điều lệnh */
export function MascotSalute({ className }: MascotProps) {
  return (
    <svg viewBox="0 0 124 158" className={className} aria-hidden>
      <RestArm side="left" />
      <Body />
      <Head />
      <path d="M79 98 Q96 90 90 64" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="89" cy="60" r="4.5" fill="#FFDCB8" />
    </svg>
  );
}

/** Chú công an vẫy tay chào (tay vẫy qua lại) */
export function MascotWave({ className }: MascotProps) {
  return (
    <svg viewBox="0 0 124 158" className={className} aria-hidden>
      <RestArm side="left" />
      <Body />
      <Head />
      <g className="animate-wave-hand" style={{ transformOrigin: '80px 98px' }}>
        <path d="M80 98 Q98 86 102 68" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="102" cy="64" r="4.5" fill="#FFDCB8" />
      </g>
    </svg>
  );
}

/** Chú công an cầm kính lúp — dùng cho tra cứu / không tìm thấy */
export function MascotSearch({ className }: MascotProps) {
  return (
    <svg viewBox="0 0 130 158" className={className} aria-hidden>
      <RestArm side="left" />
      <Body />
      <Head />
      <path d="M79 100 Q90 105 96 101" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="97" cy="101" r="4.2" fill="#FFDCB8" />
      {/* Kính lúp */}
      <line x1="100" y1="97" x2="106" y2="90" stroke="#455A64" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="110" cy="85" r="9" fill="#E3F2FD" fillOpacity=".85" stroke="#455A64" strokeWidth="3" />
      <path d="M105 81 Q108 78 112 79" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Chú công an giơ hai tay ăn mừng, có sao lấp lánh — dùng khi gửi thành công */
export function MascotCheer({ className }: MascotProps) {
  return (
    <svg viewBox="0 0 124 158" className={className} aria-hidden>
      <Body />
      <path d="M42 98 Q28 88 26 72" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="26" cy="68" r="4.5" fill="#FFDCB8" />
      <path d="M78 98 Q92 88 94 72" stroke="#2E7D32" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="94" cy="68" r="4.5" fill="#FFDCB8" />
      <Head />
      <Sparkle x={16} y={44} />
      <Sparkle x={104} y={40} delay="0.6s" />
      <Sparkle x={60} y={4} delay="1.1s" />
    </svg>
  );
}

/** Riêng phần đầu — dùng làm avatar cho trợ lý AI trong khung chat */
export function MascotHead({ className }: MascotProps) {
  return (
    <svg viewBox="14 14 92 80" className={className} aria-hidden>
      <Head />
    </svg>
  );
}

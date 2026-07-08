/**
 * Các hàm tiện ích dùng chung.
 */

/** Ghép class Tailwind có điều kiện */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Sinh mã tra cứu 6 ký tự (bỏ ký tự dễ nhầm lẫn: 0/O, 1/I/L) */
export function generateTrackingCode(length = 6): string {
  const charset = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += charset[Math.floor(Math.random() * charset.length)];
  }
  return code;
}

/** Định dạng ngày giờ theo chuẩn Việt Nam */
export function formatDate(iso: string, withTime = true): string {
  if (!iso) return '';
  const options: Intl.DateTimeFormatOptions = withTime
    ? { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    : { day: '2-digit', month: '2-digit', year: 'numeric' };
  return new Intl.DateTimeFormat('vi-VN', options).format(new Date(iso));
}

/** Giả lập độ trễ mạng (dùng cho mock API) */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Sinh id ngẫu nhiên cho message/phần tử danh sách */
export function randomId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Bỏ dấu tiếng Việt — dùng để so khớp từ khoá với văn bản người dân viết thiếu dấu */
export function stripDiacritics(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

/** Viết hoa chữ cái đầu */
export function capitalize(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Kiểm tra số điện thoại Việt Nam (chỉ khi có nhập) */
export function isValidPhone(phone: string): boolean {
  return /^(0|\+84)\d{9,10}$/.test(phone.replace(/[\s.]/g, ''));
}

/** Kiểm tra định dạng email (chỉ khi có nhập) */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Đọc và nén ảnh phía trình duyệt: thu nhỏ cạnh dài nhất về maxSize px,
 * xuất JPEG chất lượng vừa phải để lưu gọn trong localStorage.
 */
export function compressImageFile(file: File, maxSize = 1024, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được tệp ảnh'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Tệp không phải ảnh hợp lệ'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Trình duyệt không hỗ trợ xử lý ảnh'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

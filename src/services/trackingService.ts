/**
 * Dịch vụ tra cứu tiến độ xử lý (MOCK).
 * Tìm trong: (1) dữ liệu demo, (2) các ý kiến người dùng đã gửi (localStorage).
 */
import type { TrackingResult } from '../types/tracking';
import { MOCK_TRACKING, buildSteps } from '../utils/mockData';
import { readSubmissions } from './feedbackService';
import { delay } from '../utils/helpers';

export async function lookupTracking(rawCode: string): Promise<TrackingResult> {
  await delay(900);
  const code = rawCode.trim().toUpperCase();

  // 1) Mã demo
  const mock = MOCK_TRACKING.find((t) => t.code === code);
  if (mock) return mock;

  // 2) Ý kiến người dùng vừa gửi trên máy này
  const own = readSubmissions().find((s) => s.trackingCode === code);
  if (own) {
    return {
      code,
      status: 'received',
      category: own.category,
      summary: own.normalizedContent,
      createdAt: own.createdAt,
      steps: buildSteps('received', own.createdAt),
    };
  }

  throw new Error('Không tìm thấy mã tra cứu. Vui lòng kiểm tra lại 6 ký tự trên phiếu tiếp nhận.');
}

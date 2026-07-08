/**
 * Dịch vụ tin tức & pháp luật (MOCK).
 */
import type { NewsArticle, NewsTag } from '../types/news';
import { MOCK_NEWS } from '../utils/mockData';
import { delay } from '../utils/helpers';

/** Lấy danh sách bản tin, lọc theo tag nếu có, giới hạn số lượng nếu cần */
export async function fetchNews(tag?: NewsTag | 'all', limit?: number): Promise<NewsArticle[]> {
  await delay(700);
  let list = [...MOCK_NEWS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  if (tag && tag !== 'all') list = list.filter((n) => n.tag === tag);
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

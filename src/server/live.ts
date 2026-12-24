import { postNews, type PostNews } from "@/server/class-posts";
import { getStreakCached } from "@/server/motivation";
import { getReviewSummaryCached } from "@/server/review";

/** The numbers the header and tab bar show for a pupil: the streak, the review queue and the teacher's new messages. */
export type LiveUser = { streak: { days: number; todayDone: boolean }; review: { cards: number; ready: number }; posts: PostNews | null };

export async function getLiveUser(userId: string): Promise<LiveUser> {
  const [streak, review, posts] = await Promise.all([getStreakCached(userId), getReviewSummaryCached(userId), postNews(userId)]);
  return { streak: { days: streak.days, todayDone: streak.todayDone }, review: { cards: review.cards, ready: review.ready }, posts };
}

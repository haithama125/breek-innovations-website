// The four things Breek sells. Everything on the site, and every fix the
// Social Visibility Report recommends, maps to one of these.

export type ServiceId =
  | "short-form-video"
  | "social-management"
  | "paid-social"
  | "strategy-reporting";

export type Service = {
  id: ServiceId;
  /** Uppercase eyebrow shown on cards. */
  tag: string;
  /** Plain name, used in lists and in the report. */
  name: string;
  /** Card headline. */
  title: string;
  body: string;
};

export const SERVICES: Service[] = [
  {
    id: "short-form-video",
    tag: "SHORT-FORM VIDEO",
    name: "Short-form video",
    title: "Reels, TikToks and Shorts people watch",
    body: "We plan the ideas, shoot at your business, edit and caption. You get videos made to be watched to the end and shared, not filler.",
  },
  {
    id: "social-management",
    tag: "SOCIAL MANAGEMENT",
    name: "Social media management",
    title: "Your pages, posted every week",
    body: "A monthly content calendar you approve in minutes, then we post, write the captions and reply to comments and messages so your pages never go quiet.",
  },
  {
    id: "paid-social",
    tag: "PAID SOCIAL",
    name: "Paid social ads",
    title: "Your best content in front of locals",
    body: "Instagram and Facebook ads built from the posts that already work, aimed at people near you. You set the budget and see what it brought in.",
  },
  {
    id: "strategy-reporting",
    tag: "STRATEGY & REPORTING",
    name: "Strategy and reporting",
    title: "A plan, and proof it is working",
    body: "A clear monthly report on views, reach, followers and enquiries, plus a call to decide what to make more of next month.",
  },
];

export function serviceById(id: ServiceId): Service {
  return SERVICES.find((s) => s.id === id) ?? SERVICES[0];
}

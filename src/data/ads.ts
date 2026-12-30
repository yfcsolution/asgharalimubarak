export type AdCreativeId = "yfc" | "slice";

export interface AdCampaign {
  id: string;
  name: string;
  image: string;
  mobileImage?: string;
  /** Live HTML creative; the image is used only when this is absent. */
  creative?: AdCreativeId;
  destinationUrl: string;
  alt: string;
  label?: string;
  placement: "header" | "sidebar" | "sidebar-secondary" | "inline" | "footer";
  startAt?: string;
  endAt?: string;
  enabled: boolean;
  priority?: number;
}

/** Exact Google Maps share link for Slice 'n' Story (do not shorten). */
export const SLICE_N_STORY_URL = "https://share.google/BFjmaS80FaZiyhrso";
export const YFC_SOLUTION_URL = "https://yfcsolution.com/";

/** Real sponsor campaigns. */
export const LOCAL_AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: "slice-n-story-sidebar",
    creative: "slice",
    name: "Slice 'n' Story",
    image: "/ads/slice-n-story-sidebar.webp",
    mobileImage: "/ads/slice-n-story-mobile.webp",
    destinationUrl: SLICE_N_STORY_URL,
    alt: "Slice 'n' Story pizza, Bani Gala — open location in Google Maps",
    label: "Advertisement",
    placement: "sidebar",
    enabled: true,
    priority: 10,
  },
  {
    id: "yfc-solution-sidebar",
    creative: "yfc",
    name: "YFC Solution",
    image: "/ads/yfc-solution-sidebar.webp",
    mobileImage: "/ads/yfc-solution-mobile.webp",
    destinationUrl: YFC_SOLUTION_URL,
    alt: "YFC Solution — websites, CRM, software and marketing",
    label: "Advertisement",
    placement: "sidebar-secondary",
    enabled: true,
    priority: 9,
  },
  {
    id: "yfc-solution-leaderboard",
    creative: "yfc",
    name: "YFC Solution",
    image: "/ads/yfc-solution-leaderboard.webp",
    mobileImage: "/ads/yfc-solution-mobile.webp",
    destinationUrl: YFC_SOLUTION_URL,
    alt: "YFC Solution — websites, CRM, software and marketing",
    label: "Advertisement",
    placement: "header",
    enabled: true,
    priority: 9,
  },
  {
    id: "slice-n-story-leaderboard",
    creative: "slice",
    name: "Slice 'n' Story",
    image: "/ads/slice-n-story-leaderboard.webp",
    mobileImage: "/ads/slice-n-story-mobile.webp",
    destinationUrl: SLICE_N_STORY_URL,
    alt: "Slice 'n' Story pizza, Bani Gala — open location in Google Maps",
    label: "Advertisement",
    placement: "header",
    enabled: false,
    priority: 10,
  },
  {
    id: "yfc-solution-inline",
    creative: "yfc",
    name: "YFC Solution",
    image: "/ads/yfc-solution-inline.webp",
    mobileImage: "/ads/yfc-solution-mobile.webp",
    destinationUrl: YFC_SOLUTION_URL,
    alt: "YFC Solution — websites, CRM, software and marketing",
    label: "Advertisement",
    placement: "inline",
    enabled: true,
    priority: 5,
  },
];

// Member video reviews for the Member stories carousel on the homepage.
// To add a video, put the .mp4 in public/videos/ and a poster image (a still
// from the video) in public/images/, then add an entry here. The carousel
// always shows at least 3 slides: any slot without a video shows an
// "Add the … member video here" placeholder until one is added.

export type MemberVideo = {
  src: string;
  poster: string;
};

export const memberVideos: readonly MemberVideo[] = [
  { src: "/videos/member-video-1.mp4", poster: "/images/member-video-1-poster.jpg" },
  { src: "/videos/member-video-2.mp4", poster: "/images/member-video-2-poster.jpg" },
  { src: "/videos/member-video-3.mp4", poster: "/images/member-video-3-poster.jpg" },
];

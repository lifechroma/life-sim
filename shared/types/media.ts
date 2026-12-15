export type Media = {
  id: string;
  url: string;
  type: 'image' | 'video';
  alt: string;
  credit?: string;
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
};

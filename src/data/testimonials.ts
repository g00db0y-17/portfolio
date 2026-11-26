export interface VerifiedTestimonial {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  service: string;
  quote: string;
  date: string;
}

/**
 * Verified Client Testimonials.
 * Add real, attributable client testimonials here once collected.
 * Never populate this list with fabricated names, photos, or reviews.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

export interface TestimonialPlaceholderSlot {
  id: string;
  slotIndex: string;
  category: string;
  promptNote: string;
}

export const TESTIMONIAL_PLACEHOLDER_SLOTS: TestimonialPlaceholderSlot[] = [
  {
    id: 'slot-01',
    slotIndex: '01',
    category: 'AI Solutions & Automation',
    promptNote: 'Reserved for a verified client review following completed AI workflow and productivity engagements.',
  },
  {
    id: 'slot-02',
    slotIndex: '02',
    category: 'Video Editing & Digital Marketing',
    promptNote: 'Reserved for a verified creator or brand endorsement on video storytelling and social campaign work.',
  },
  {
    id: 'slot-03',
    slotIndex: '03',
    category: 'Web Development & Virtual Assistance',
    promptNote: 'Reserved for a verified testimonial covering responsive website builds or ongoing digital support.',
  },
];

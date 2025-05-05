import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
} = {
    subheading: "Providing fast, easy and realiable grocery delivery services.",
    quickLinks: [
      {
          text: "Features",
          url: "#features"
      },
      {
          text: "FAQs",
          url: "#faq"
      },
      // {
      //     text: "Testimonials",
      //     url: "#testimonials"
      // }
    ],
    email: 'restock@kulvix.com',
    telephone: '08100201257',
    socials: {
      x: 'https://x.com/kulvix',
      facebook: 'https://facebook.com/kulvix',
      linkedin: 'https://www.linkedin.com/in/kulvix',
      instagram: 'https://www.instagram.com/kulvix',
      // github: 'https://github.com',
      // x: 'https://twitter.com/x',
      // youtube: 'https://youtube.com',
      // threads: 'https://www.threads.net',
    }
}
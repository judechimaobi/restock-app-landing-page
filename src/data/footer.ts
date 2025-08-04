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
    email: 'restockapp2025@kulvix.com',
    telephone: '08100201257',
    socials: {
      facebook: 'https://web.facebook.com/profile.php?id=61578712282311',
      x: 'https://x.com/MyRestockApp',
      instagram: 'https://www.instagram.com/restockappofficial',
      // linkedin: 'https://www.linkedin.com/in/kulvix',
      // github: 'https://github.com',
      // x: 'https://twitter.com/x',
      // youtube: 'https://youtube.com',
      // threads: 'https://www.threads.net',
    }
}
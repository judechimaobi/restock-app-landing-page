import { IFAQ } from "@/types";
import { siteDetails } from "./siteDetails";

export const faqs: IFAQ[] = [
    {
        question: `How does ${siteDetails.siteName} ensure fast delivery?`,
        answer: 'We partner with trusted local logistics providers to offer same-day delivery on most items. You can also schedule deliveries for when it’s most convenient — right from the checkout screen.',
    },
    {
        question: `What are Loyalty NFT Points and how do I use them?`,
        answer: 'Every purchase you make earns you blockchain-secured NFT points. These points can be redeemed for discounts, exclusive bundles, or special perks as you level up in our loyalty program.',
    },
    {
        question: 'Can I track my order in real time?',
        answer: `Yes! After checkout, you’ll get a live tracking link and updates on your order status. You’ll know exactly when to expect your delivery — down to the minute.`
    },
    {
        question: 'Is my payment information secure?',
        answer: 'Absolutely. We use industry-standard encryption and partner with certified payment gateways to ensure your data is safe. You can also use our in-app wallet for faster, safer checkout.',
    },
    {
        question: 'How long does the delivery take?',
        answer: 'We offer same-day delivery for orders placed before the daily cut-off time, typically within 12-48 hours depending on your location. You can also schedule a delivery slot that works best for you during checkout. Real-time tracking keeps you updated every step of the way.'
    },
    {
        question: 'What if I need help using the app?',
        answer: `Our dedicated support team is available 24/7 via chat, call or email. We've got your back!`
    }
];
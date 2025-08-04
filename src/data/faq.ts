import { IFAQ } from "@/types";
import { siteDetails } from "./siteDetails";

export const faqs: IFAQ[] = [
    {
        question: `How does ${siteDetails.siteName} ensure fast delivery?`,
        answer: 'We partner with trusted local logistics providers to offer delivery within 24 working hour.',
    },
    // {
    //     question: `What are Loyalty NFT Points and how do I use them?`,
    //     answer: 'Every purchase you make earns you blockchain-secured NFT points. These points can be redeemed for discounts, exclusive bundles, or special perks as you level up in our loyalty program.',
    // },
    {
        question: 'Can I track my order in real time?',
        answer: `Yes! After checkout, you can track your orders and get updates on your order status by clicking on the "Track order" button on the current orders screen - all within the app. You’ll know exactly when to expect your delivery.`
    },
    {
        question: 'Is my payment information secure?',
        answer: 'Absolutely. We use industry-standard encryption and partner with certified payment gateways to ensure your data is safe.',
    },
    {
        question: 'How long does the delivery take?',
        answer: 'We offer same-day delivery for orders placed before the daily cut-off time, typically within 24 working hours depending on your location. Real-time tracking keeps you updated every step of the way.'
    },
    {
        question: 'What if I need help using the app?',
        answer: `Our dedicated support team is available 24/7 via chat, call or email. We've got your back!`
    }
];
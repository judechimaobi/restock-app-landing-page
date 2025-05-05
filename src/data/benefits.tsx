import { FiBarChart2, FiBriefcase, FiLock, FiPieChart, FiShield, FiTarget, FiTrendingUp, FiUser } from "react-icons/fi";
import {
  FiZap,
  FiRefreshCw,
  FiPlusCircle,
  FiClock,
  FiCalendar,
  FiMapPin,
  FiGift,
  FiPercent,
  FiAward,
  FiBox,
  FiSettings,
  FiPackage,
  FiCreditCard,
  FiFileText,
  FiZapOff,
  FiDollarSign,
  FiSliders,
  FiCheckSquare,
  FiUserCheck,
  FiAlertCircle,
} from "react-icons/fi";

import { IBenefit } from "@/types"

export const benefits: IBenefit[] = [
    {
        title: "Product Type Selection",
        description: "Shop exactly what you need — your way.",
        bullets: [
            {
                title: "Choose Specific Variants",
                description: "Pick the exact type, size, or brand of any product (e.g., ripe plantains, brown eggs, boneless chicken).",
                icon: <FiCheckSquare  size={26} />
            },
            {
                title: "Personalized Preferences",
                description: "Set your preferences once, and we’ll remember them for future orders.",
                icon: <FiUserCheck size={26} />
            },
            {
                title: "Clear Availability Info",
                description: "See what’s in stock for each variant in real-time — no surprises at checkout.",
                icon: <FiAlertCircle size={26} />
            }
        ],
        imageSrc: "/images/mockup-pt.png"
    },
    // {
    //     title: "Smart Shopping Lists",
    //     description: "Streamline your grocery runs with AI-suggested lists tailored to your past purchases and preferences.",
    //     bullets: [
    //         {
    //             title: "Auto-Suggestions",
    //             description: "Get intelligent item suggestions based on seasonality and your buying habits.",
    //             icon: <FiZap size={26} />
    //         },
    //         {
    //             title: "List Syncing",
    //             description: "Real-time syncing across devices so you never forget an item.",
    //             icon: <FiRefreshCw size={26} />
    //         },
    //         // {
    //         //     title: "Predictive Analysis",
    //         //     description: "Get ahead of your finances with spending forecasts and alerts.",
    //         //     icon: <FiPlusCircle size={26} />
    //         // }
    //     ],
    //     imageSrc: "/images/mockup-1.webp"
    // },
    {
        title: "Budget-Friendly Bundles",
        description: "Save more with curated product bundles tailored to your needs and budget.",
        bullets: [
            {
                title: "Pre-Built Essentials",
                description: "Bundles for families, students, or health-focused shoppers.",
                icon: <FiBox size={26} />
            },
            {
              title: "Price Comparison",
              description: "See savings compared to buying items individually.",
              icon: <FiPieChart size={26} />
            },
            {
              title: "Bulk Savings",
              description: "Enjoy discounts when you buy more.",
              icon: <FiPackage size={26} />
            },
            // {
            //     title: "Custom Bundling",
            //     description: "Create your own bundles for maximum convenience.",
            //     icon: <FiBriefcase size={26} />
            // },
            
            // {
            //     title: "Customizable Packs",
            //     description: "Pick and swap items to suit your preferences.",
            //     icon: <FiSettings size={26} />
            // },
            
        ],
        imageSrc: "/images/mockup-bundle.png"
    },
    {
        title: "Secure Payments & Wallet",
        description: "Shop confidently with our fast, secure, and seamless checkout experience.",
        bullets: [
            {
                title: "Multiple Payment Options",
                description: "Pay via cards, transfers, or wallet balance.",
                icon: <FiCreditCard size={26} />
            },
            {
                title: "One-Tap Checkout",
                description: "Save time with quick, secure reordering.",
                icon: <FiDollarSign size={26} />
            },
            {
                title: "Transaction History",
                description: "Easily track and review past purchases.",
                icon: <FiFileText size={26} />
            }
        ],
        imageSrc: "/images/mockup-payment.png"
    },
    // {
    //     title: "Loyalty NFT Rewards",
    //     description: "Earn exclusive NFT-based points and unlock member-only perks.",
    //     bullets: [
    //         {
    //             title: "Earn as You Shop",
    //             description: "Get NFT points with every purchase — stored in your wallet.",
    //             icon: <FiGift size={26} />
    //         },
    //         {
    //             title: "Redeem for Discounts",
    //             description: "Use points to unlock special discounts and deals.",
    //             icon: <FiPercent size={26} />
    //         },
    //         {
    //             title: "Unlock Tiers & Badges",
    //             description: "Progress through loyalty tiers and earn unique Restock collectibles.",
    //             icon: <FiAward size={26} />
    //         }
    //     ],
    //     imageSrc: "/images/mockup-1.webp"
    // },
    {
        title: "On-Demand & Scheduled Delivery",
        description: "Get groceries delivered on your terms — fast, reliable, and contactless.",
        bullets: [
            {
                title: "On-time Delivery",
                description: "Receive orders with 24 hours in select areas.",
                icon: <FiClock size={26} />
            },
            {
                title: "Real-Time Tracking",
                description: "Track your delivery live with ETA updates.",
                icon: <FiMapPin size={26} />
            },
            {
                title: "Transaction History",
                description: "Easily track and review past purchases.",
                icon: <FiCalendar size={26} />
            }
        ],
        imageSrc: "/images/mockup-home.png"
    },
]
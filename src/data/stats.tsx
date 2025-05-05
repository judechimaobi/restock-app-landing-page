// import { BsBarChartFill, BsFillStarFill } from "react-icons/bs";
// import { PiGlobeFill } from "react-icons/pi";
import {
  FiShoppingCart,
  FiThumbsUp,
  FiStar,
  FiClock,
  FiMapPin
} from "react-icons/fi";

import { IStats } from "@/types";

export const stats: IStats[] = [
  {
    title: "100+",
    icon: <FiShoppingCart size={34} color="green" className="text-green-600" />,
    description: "Orders delivered successfully to happy customers every month."
  },
  {
    title: "95%",
    icon: <FiThumbsUp size={34} color="blue" className="text-blue-500" />,
    description: "Customer satisfaction rate based on post-delivery feedback."
  },
  {
    title: "4.8",
    icon: <FiStar size={34} color="orange" className="text-yellow-500" />,
    description: "Average rating across Google Play and App Store reviews."
  },
  {
    title: "10 mins",
    icon: <FiClock size={34} color="purple" className="text-purple-500" />,
    description: "Average time it takes to place and confirm an order."
  },
  {
    title: "20+",
    icon: <FiMapPin size={34} color="red" className="text-red-500" />,
    description: "Locations currently covered with on-demand delivery."
  }
  
];
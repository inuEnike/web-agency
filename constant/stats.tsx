"use client";
import { useEffect, useState } from "react";
import {
  HiOutlineBriefcase,
  HiOutlineStar,
  HiOutlineClock,
  HiOutlineSupport,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const CountStats = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count >= 98) {
      return;
    }
    const timer = setTimeout(() => {
      setCount((prev) => prev + 1);
    }, 20);
    return () => clearTimeout(timer);
  }, [count]);
  return <span>{count}%</span>;
};

export const stats = [
  {
    value: "150+",
    label1: "Projects",
    label2: "Completed",
    icon: <HiOutlineBriefcase className="md:text-3xl text-2xl" />,
  },
  {
    value: <CountStats />,
    label1: "Client",
    label2: "Satisfaction",
    icon: <HiOutlineStar className="md:text-3xl text-2xl" />,
  },
  {
    value: "3+",
    label1: "Years of",
    label2: "Experience",
    icon: <HiOutlineClock className="md:text-3xl text-2xl" />,
  },
  {
    value: "24/7",
    label1: "Support",
    label2: "Available",
    icon: <HiOutlineSupport className="md:text-3xl text-2xl" />,
  },
  {
    value: "24h",
    label1: "Avg Response",
    label2: "Time",
    icon: <HiOutlineLightningBolt className="md:text-3xl text-2xl" />,
  },
];

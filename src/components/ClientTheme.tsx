"use client";
import { useEffect, useState, ReactNode } from "react";

export default function ClientTheme({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light"); // default على السيرفر

  useEffect(() => {
    const userPref = localStorage.getItem("theme") || "light";
    setTheme(userPref);
  }, []);

  return <div className={theme}>{children}</div>;
}

"use client";
import React, { useState } from "react";
import { ViewToggle } from "./ViewToggle";

interface ViewToggleWrapperProps {
  locale: string;
  onSortChange: (sortBy: string) => void;
  onViewChange: (view: "grid" | "list") => void;
}

export function ViewToggleWrapper({
  locale,
  onSortChange,
  onViewChange,
}: ViewToggleWrapperProps) {
  const [currentView, setCurrentView] = useState<"grid" | "list">("grid");

  const handleSortChange = (sortBy: string) => {
    onSortChange(sortBy);
  };

  const handleViewChange = (view: "grid" | "list") => {
    setCurrentView(view);
    onViewChange(view);
  };

  return (
    <ViewToggle
      onViewChange={handleViewChange}
      currentView={currentView}
      locale={locale}
    />
  );
}

"use client";
import React, { useState } from "react";
import { Grid3X3, List, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ViewToggleProps {
  onViewChange: (view: "grid" | "list") => void;
  currentView: "grid" | "list";
  locale: string;
  className?: string;
}

export function ViewToggle({
  onViewChange,
  currentView,
  className
}: ViewToggleProps) {
  return (
     <div className={cn("flex items-center gap-2", className)}>
      <button
        onClick={() => onViewChange("grid")}
        className={`p-2 rounded-lg ${
          currentView === "grid"
            ? "bg-primary text-white"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        <Grid3X3 className="h-5 w-5" />
      </button>

      <button
        onClick={() => onViewChange("list")}
        className={`p-2 rounded-lg ${
          currentView === "list"
            ? "bg-primary text-white"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        <List className="h-5 w-5" />
      </button>
    </div>
  );
}

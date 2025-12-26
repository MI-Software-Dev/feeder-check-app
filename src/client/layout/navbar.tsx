"use client";
import { themeStore } from "@/client/hooks";
import { observer } from "mobx-react";
import { FC } from "react";

export const Navbar: FC = observer(() => {
  return (
    <header className="border-b-2 border-border w-full navbar py-4">
      <div className="navbar-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <svg
              className="w-6 h-6 text-primary-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-base-content">
              Feeder Check
            </h1>
            <p className="text-xs text-muted-foreground text-base-content">
              SMT Feeder Validation Tool
            </p>
          </div>
        </div>
      </div>
      <div className="navbar-end">
        <button
          className="btn "
          onClick={() =>
            themeStore.setTheme(themeStore.theme == "light" ? "dark" : "light")
          }
        >
          {themeStore.theme}
        </button>
      </div>
    </header>
  );
});

"use client";
import { makeAutoObservable } from "mobx";
import { observer } from "mobx-react";
import { FC, useEffect } from "react";
import { Geist, Geist_Mono } from "next/font/google";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

class ThemeStore {
  theme: string = "dark";
  constructor() {
    makeAutoObservable(this);
  }

  init = () => {
    this.theme = this.localStorageTheme();
  };

  localStorageTheme = () =>
    localStorage.getItem("theme") ?? ("light" as "light" | "dark");

  setTheme(theme: "light" | "dark") {
    this.theme = theme;
    localStorage.setItem("theme", theme);
  }
}

export const themeStore = new ThemeStore();

export const ThemeProvider: FC<{ children: React.ReactNode }> = observer(
  ({ children }) => {
    useEffect(themeStore.init, []);
    return (
      <body
        data-theme={themeStore.theme}
        className={`font-sans min-h-screen bg-base-100 ${_geist.className} ${_geistMono.className}  `}
      >
        {children}
      </body>
    );
  }
);

"use client";
import { withBasePath } from "@/client/utils";
import { usePathname, useRouter } from "next/navigation";
import { FC, use, useEffect } from "react";

export const Tabs: FC = () => {
  const routeTabs = [
    { label: "Width Pitch", href: "/width-pitch" },
    { label: "Feeder Layout", href: "/feeder-layout" },
    { label: "Feeder WI", href: "/feeder-wi" },
  ];
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If no tab is selected, redirect to the first tab

    if (pathname === "/") {
      router.push("/feeder-layout");
    }
  }, [router]);

  return (
    <div
      role="tablist"
      className="tabs mb-6 border-b-base-content/10 border-b shadow"
    >
      {routeTabs.map((tab, index) => (
        <input
          key={index}
          type="radio"
          name="my_tabs" // ✅ SAME name
          role="tab"
          className="tab checked:bg-primary checked:text-white  checked:text-primary-foreground font-bold text-base-content hover:bg-primary/10 duration-200 transition-colors checked:hover:bg-primary"
          aria-label={tab.label}
          checked={pathname === tab.href}
          onChange={() => router.push(tab.href)}
        />
      ))}
    </div>
  );
};

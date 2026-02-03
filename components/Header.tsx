"use client";

import { usePathname } from "next/navigation";
import type { NavigationMenuProps } from "@dfds-frontend/compass-ui";
import { NavigationMenu } from "@dfds-frontend/compass-ui";

type TabKey = "HOME";

const TABS: NavigationMenuProps<TabKey, never>["menuConfig"] = {
  HOME: {
    label: "Home",
    link: "/",
    megaMenu: [],
    asideMenu: [],
  },
};

const TAB_KEYS = Object.keys(TABS) as TabKey[];

function resolveActiveTab(_pathname: string): TabKey {
  return "HOME";
}

export default function Header() {
  const pathname = usePathname();
  const activeTab = resolveActiveTab(pathname);

  return (
    <NavigationMenu
      logoType="regular"
      logoHref="/"
      defaultActiveTab={activeTab}
      menuConfig={TABS}
      actionDispatch={{}}
    />
  );
}

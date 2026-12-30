import { useLocation } from "@tanstack/react-router";
import { closePhoneSidebar, PhoneSidebar, SidebarContent, SidebarRow } from "groundwork/ui";
import { useSyncExternalStore, type RefObject } from "react";
import { MenuLink } from "#components/menu/MenuLink";
import { homePage, innerPages } from "#components/menu/pages";

// Tailwind's `md`, where the header shows these pages as links.
const HEADER_LINKS_FIT = "(width >= 48rem)";

const subscribe = (onChange: () => void) => {
  const query = matchMedia(HEADER_LINKS_FIT);
  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
};

const useHeaderHasLinks = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(HEADER_LINKS_FIT).matches,
    () => true,
  );

export const PhoneMenu = ({ swipeRef }: { swipeRef: RefObject<HTMLElement | null> }) => {
  const headerHasLinks = useHeaderHasLinks();
  const pathname = useLocation({ select: (location) => location.pathname });

  if (headerHasLinks) return null;

  return (
    <PhoneSidebar swipeRef={swipeRef}>
      <SidebarContent>
        {[homePage, ...innerPages].map((page) => (
          <SidebarRow
            key={page.href}
            render={<MenuLink page={page} variant="row" onClick={closePhoneSidebar} />}
            icon={page.icon}
            isCurrent={page.href === pathname}
          >
            {page.label}
          </SidebarRow>
        ))}
      </SidebarContent>
    </PhoneSidebar>
  );
};

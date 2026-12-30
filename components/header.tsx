import { SidebarButton } from "groundwork/ui";
import { MenuLink } from "#components/menu/MenuLink";
import { innerPages } from "#components/menu/pages";
import { HomeLogoLink } from "#components/sound/HomeLogoLink";

export const Header = () => {
  return (
    <>
      <div className="sticky top-0 z-10 border-t-4 border-brand-500 bg-background dark:border-brand-700">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-2 py-4 md:px-6 lg:px-20">
          <SidebarButton className="md:hidden" />
          <HomeLogoLink />
          <nav aria-label="Pages" className="ml-auto hidden md:block">
            <ul className="no-list-item flex list-none">
              {innerPages.map((page) => (
                <li key={page.href} className="px-3 lg:px-4">
                  <MenuLink page={page} variant="header">
                    {page.label}
                  </MenuLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="page-fade-top fixed z-10 h-8 w-screen"></div>
      <div className="page-fade-bottom fixed bottom-0 z-10 h-8 w-screen"></div>
    </>
  );
};

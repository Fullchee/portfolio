import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import type { MenuPage } from "#components/menu/pages";

const activeOptions = { exact: true, includeSearch: false };

const menuLinkVariants = cva("no-underline", {
  variants: {
    variant: {
      header:
        "pb-1 font-mono-display text-base tracking-wider aria-[current=page]:text-primary lg:text-xl",
      /** `SidebarRow` adds the rest. */
      row: "no-link-underline",
    },
  },
});

type Props = Pick<ComponentProps<"a">, "aria-current" | "children" | "className" | "onClick"> &
  Required<VariantProps<typeof menuLinkVariants>> & { page: MenuPage };

export const MenuLink = ({ page, variant, className, children, ...props }: Props) => {
  const classes = menuLinkVariants({ variant, className });

  return page.isFile === true ? (
    <a href={page.href} className={classes} {...props}>
      {children}
    </a>
  ) : (
    <Link to={page.href} activeOptions={activeOptions} className={classes} {...props}>
      {children}
    </Link>
  );
};

import { createFileRoute } from "@tanstack/react-router";
import { iconCredits, type IconCredit } from "#components/common/icons";
import { pageHead } from "#lib/metadata";

const libraries: Record<IconCredit["library"], { url: (name: string) => string; licence: string }> =
  {
    "Font Awesome": {
      url: (name) => `https://fontawesome.com/icons/${name}?style=brands`,
      licence: "by Font Awesome (fab) is licensed under CC Attribution 4.0",
    },
    Lucide: {
      url: (name) => `https://lucide.dev/icons/${name}`,
      licence: "by Lucide is licensed under ISC",
    },
  };

const Attribution = ({ credit: { library, name } }: { credit: IconCredit }) => {
  const { url, licence } = libraries[library];

  return (
    <li>
      <a href={url(name)}>
        "{name}" {licence}
      </a>
    </li>
  );
};

export const Route = createFileRoute("/attributions")({
  head: () =>
    pageHead({
      title: "Attributions",
      description: "Icon and sound attributions used on fullchee.com",
      path: "/attributions",
    }),
  component: AttributionsPage,
});

function AttributionsPage() {
  return (
    <ul className="p-10">
      {iconCredits.map((credit) => (
        <Attribution key={credit.name} credit={credit} />
      ))}
      <li>
        <a href="https://buttons.joshwcomeau.com">
          Click sounds by Josh W. Comeau, licensed under MIT
        </a>
      </li>
    </ul>
  );
}

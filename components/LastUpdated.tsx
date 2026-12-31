interface Props {
  /** ISO date, such as `2026-11-14`. Change it by hand when the page's content changes. */
  date: string;
}

// An ISO date is midnight UTC, so another time zone could show the day before.
const readableDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

export const LastUpdated = ({ date }: Props) => (
  <p className="text-muted-foreground">
    Last updated <time dateTime={date}>{readableDate(date)}</time>
  </p>
);

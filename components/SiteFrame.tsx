import { useRef, type ReactNode } from "react";
import { Footer } from "#components/footer";
import { Header } from "#components/header";
import { PhoneMenu } from "#components/menu/PhoneMenu";

export const SiteFrame = ({ children }: { children: ReactNode }) => {
  // Not the body: the open menu sits in the body too, and a swipe there must not count.
  const swipeRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div ref={swipeRef} className="gw-touch-swipe-x">
        <Header />
        <div className="mx-auto min-h-screen max-w-6xl px-6 pt-8 md:px-24">
          <main>{children}</main>
        </div>
        <Footer />
      </div>
      <PhoneMenu swipeRef={swipeRef} />
    </>
  );
};

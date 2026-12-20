import Image from "next/image";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="grid items-center gap-12 py-20 sm:py-28 md:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="font-display mt-4 text-7xl sm:text-8xl">
          This page wandered off.
        </h1>
        <p className="mt-5 max-w-md text-muted">
          That page doesn&apos;t exist. The projects are all on the homepage.
        </p>
        <div className="mt-8">
          <ButtonLink href="/#projects">See projects</ButtonLink>
        </div>
      </div>
      <div className="mx-auto w-60 rotate-2 bg-paper p-2.5 pb-3 ring-1 ring-line md:w-72">
        <Image
          src="/curious-cat.webp"
          alt="A black cat peering over a pink wall"
          width={960}
          height={1269}
          sizes="288px"
          className="aspect-[4/5] w-full object-cover object-top"
        />
      </div>
    </Container>
  );
}

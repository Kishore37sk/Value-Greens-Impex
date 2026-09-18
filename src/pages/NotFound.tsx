import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { LogoMark } from '@/components/ui/Logo';
import { HeroBackdrop } from '@/components/Hero/HeroBackdrop';
import { Seo } from '@/components/seo/Seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Value Greens Impex"
        description="The page you were looking for could not be found."
        path="/404"
        noIndex
      />

      <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-[var(--nav-h)]">
        <HeroBackdrop subtle />

        <Container size="wide" className="relative z-10 py-24 text-center">
          <LogoMark size={88} plate className="mx-auto" />

          <p className="mt-10 font-display text-[clamp(4rem,12vw,8rem)] leading-none text-canvas/12">
            404
          </p>
          <h1 className="-mt-6 font-display text-[clamp(1.9rem,4vw,2.75rem)] text-canvas">
            This page could not be found
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-relaxed text-canvas/65">
            The link may be out of date. Everything we export sits under spices and garments.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/" size="lg" variant="cream">
              Back to home
            </Button>
            <Button to="/products" size="lg" variant="light">
              View products
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

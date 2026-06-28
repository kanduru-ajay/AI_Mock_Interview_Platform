import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Features } from "@/components/landing/features";

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16">
          <div className="container text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to prepare for your next interview and land your dream job.
            </p>
          </div>
        </section>
        <Features />
      </main>
      <Footer />
    </div>
  );
}

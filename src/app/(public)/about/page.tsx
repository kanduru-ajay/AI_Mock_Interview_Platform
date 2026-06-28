import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Testimonials } from "@/components/landing/testimonials";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
              <p className="text-lg text-muted-foreground mb-8">
                We&apos;re on a mission to help everyone ace their interviews through AI-powered practice
                and personalized feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-primary mb-2">50K+</div>
                <p className="text-muted-foreground">Active Users</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-primary mb-2">1M+</div>
                <p className="text-muted-foreground">Interviews Completed</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <p className="text-muted-foreground">Success Rate</p>
              </div>
            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-center">Our Mission</h2>
              <p className="text-muted-foreground text-center">
                We believe everyone deserves access to quality interview preparation. Our AI-powered
                platform provides personalized, affordable, and effective interview practice for
                professionals at every stage of their career.
              </p>
            </div>
          </div>
        </section>
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

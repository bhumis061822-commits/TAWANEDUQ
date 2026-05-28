import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListSchools } from "@workspace/api-client-react";

export default function Home() {
  const { data: schools, isLoading } = useListSchools({});

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary/5 py-20 lg:py-32">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6 max-w-3xl mx-auto leading-tight">
              Discover the <span className="text-secondary">Perfect School</span> for Your Child's Future
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              TAWANEDUQ uses advanced AI to understand your child's potential and matches them with schools that nurture their unique talents.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/test">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Take the AI Assessment
                </Button>
              </Link>
              <Link href="/schools">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-primary text-primary hover:bg-primary/5">
                  Browse Schools
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">How TAWANEDUQ Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">A simple, data-driven approach to one of life's most important decisions.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "01", title: "Take the AI Test", desc: "A brief, engaging assessment designed to uncover your child's innate strengths and professional inclinations." },
                { step: "02", title: "Discover Professions", desc: "Our AI analyzes the results and suggests future career paths where your child is most likely to thrive." },
                { step: "03", title: "Find the Right School", desc: "Get matched with schools in your city that have a proven track record of nurturing those specific talents." }
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-md bg-white text-center p-6 hover-elevate">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl font-bold font-serif mx-auto mb-6">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Schools */}
        <section className="py-20 bg-primary/5">
          <div className="container px-4 mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-2">Featured Schools</h2>
                <p className="text-muted-foreground">Top-rated institutions on our platform</p>
              </div>
              <Link href="/schools">
                <Button variant="link" className="text-primary hidden sm:flex">View all schools</Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {isLoading ? (
                Array(3).fill(0).map((_, i) => (
                  <div key={i} className="h-80 bg-muted animate-pulse rounded-xl"></div>
                ))
              ) : schools?.slice(0, 3).map((school) => (
                <Link key={school.id} href={`/schools/${school.id}`}>
                  <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow border-border overflow-hidden">
                    <div className="h-32 bg-primary/10 flex items-center justify-center p-6">
                      <h3 className="text-xl font-bold text-primary font-serif text-center">{school.name}</h3>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">{school.city}</span>
                        <div className="flex items-center gap-1 text-secondary font-medium">
                          <span>★</span> {school.averageRating.toFixed(1)}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{school.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {school.professions.slice(0, 2).map((p) => (
                          <span key={p} className="text-xs px-2 py-1 bg-primary/5 text-primary rounded-full font-medium">
                            {p}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Footer Section */}
        <section className="py-20 bg-white">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">Guided by Experience</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                "We built TAWANEDUQ because we believe every child deserves an environment that recognizes their unique brilliance."
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-center gap-12 max-w-3xl mx-auto">
              <div className="flex flex-col items-center text-center">
                <Avatar className="w-32 h-32 mb-4 border-4 border-primary/10">
                  <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-serif">NS</AvatarFallback>
                </Avatar>
                <h4 className="text-xl font-bold">Neha Sharma</h4>
                <p className="text-primary font-medium">CEO</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Avatar className="w-32 h-32 mb-4 border-4 border-secondary/20">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-3xl font-serif">MA</AvatarFallback>
                </Avatar>
                <h4 className="text-xl font-bold">Mahek Arora</h4>
                <p className="text-primary font-medium">Co-Founder & CTO</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

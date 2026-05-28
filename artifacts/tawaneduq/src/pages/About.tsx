import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">About TAWANEDUQ</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We believe that every child has a unique brilliance. Our mission is to help parents find the environment where that brilliance can truly shine.
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-20">
            <h2 className="text-2xl font-serif font-bold text-primary">The Indian Education Landscape is Overwhelming</h2>
            <p>
              Choosing a school in India is often a stressful process driven by rumors, prestige, and anxiety. Parents want what's best for their children, but "best" is highly subjective. What if your child is a natural artist, but is placed in an environment that only rewards rote memorization? 
            </p>
            <p>
              TAWANEDUQ was born from a simple realization: <strong>Education should fit the child, not the other way around.</strong>
            </p>
            
            <h2 className="text-2xl font-serif font-bold text-primary mt-10">How We Make a Difference</h2>
            <p>
              We've built an AI-powered engine that shifts the focus from "Which is the top school?" to "Which is the right school?"
            </p>
            <ul>
              <li><strong>Discover Potential:</strong> Our engaging assessments are designed to uncover innate strengths rather than test acquired knowledge.</li>
              <li><strong>Map to the Future:</strong> We translate these strengths into potential professional inclinations.</li>
              <li><strong>Curated Matching:</strong> We recommend schools that have a proven track record of nurturing those specific talents, backed by real parent reviews.</li>
            </ul>
          </div>

          <div className="bg-primary/5 rounded-2xl p-8 md:p-12 mb-20 text-center">
            <h2 className="text-3xl font-serif font-bold text-primary mb-12">Our Leadership</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col items-center">
                <Avatar className="w-40 h-40 mb-6 border-4 border-white shadow-md">
                  <AvatarFallback className="bg-primary text-primary-foreground text-4xl font-serif">NS</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold text-primary">Neha Sharma</h3>
                <p className="text-secondary font-medium text-lg mb-4">CEO & Co-Founder</p>
                <p className="text-muted-foreground text-center">
                  "As a mother of two, I spent months agonizing over school admissions. I realized parents needed a compass, not just a directory."
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <Avatar className="w-40 h-40 mb-6 border-4 border-white shadow-md">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-4xl font-serif">MA</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold text-primary">Mahek Arora</h3>
                <p className="text-secondary font-medium text-lg mb-4">CTO & Co-Founder</p>
                <p className="text-muted-foreground text-center">
                  "We use technology not to replace human intuition, but to empower it with data. Our AI helps parents see the paths they might have missed."
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-2">Have questions? We're here to help.</p>
            <p className="font-medium text-primary">hello@tawaneduq.in</p>
            <p className="font-medium text-primary">+91 98765 43210</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

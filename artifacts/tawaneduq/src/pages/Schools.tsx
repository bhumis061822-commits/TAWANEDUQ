import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useListSchools } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Schools() {
  const [city, setCity] = useState<string>("");
  const [profession, setProfession] = useState<string>("");

  const { data: schools, isLoading } = useListSchools({
    query: { queryKey: ["schools", city, profession] }
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-serif font-bold text-primary mb-4">School Directory</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Browse our curated list of partner schools and find the perfect match for your child.</p>
          </div>

          <Card className="mb-10 border-none shadow-md">
            <CardContent className="p-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">City</label>
                <Input 
                  placeholder="e.g. Mumbai, Delhi, Bangalore" 
                  value={city}
                  onChange={e => setCity(e.target.value)}
                />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Focused Profession</label>
                <Select value={profession} onValueChange={setProfession}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Professions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Professions</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Medicine">Medicine</SelectItem>
                    <SelectItem value="Arts">Arts</SelectItem>
                    <SelectItem value="Law">Law</SelectItem>
                    <SelectItem value="Business">Business</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-xl"></div>
              ))}
            </div>
          ) : schools?.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-xl font-bold text-primary mb-2">No schools found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {schools?.map((school) => (
                <Link key={school.id} href={`/schools/${school.id}`}>
                  <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow border-border overflow-hidden group">
                    <div className="h-32 bg-primary/10 flex items-center justify-center p-6 group-hover:bg-primary/20 transition-colors">
                      <h3 className="text-xl font-bold text-primary font-serif text-center">{school.name}</h3>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">{school.city}</span>
                        <div className="flex items-center gap-1 text-secondary font-medium">
                          <span>★</span> {school.averageRating.toFixed(1)} <span className="text-muted-foreground text-xs font-normal">({school.reviewCount})</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{school.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {school.professions.slice(0, 3).map((p) => (
                          <span key={p} className="text-xs px-2 py-1 bg-primary/5 text-primary rounded-full font-medium">
                            {p}
                          </span>
                        ))}
                        {school.professions.length > 3 && (
                          <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full font-medium">
                            +{school.professions.length - 3}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

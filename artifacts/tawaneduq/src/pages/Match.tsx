import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useGetTestResult, useCreatePayment, useMatchSchools } from "@workspace/api-client-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Match() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const testResultId = parseInt(searchParams.get("testResultId") || "0");
  
  const { data: testResult } = useGetTestResult(testResultId, {
    query: { enabled: !!testResultId }
  });

  const professionsStr = testResult?.professions.map(p => p.name).join(",") || "";

  const { data: matchData, refetch: refetchMatch } = useMatchSchools(
    { professions: professionsStr, testResultId },
    { query: { enabled: !!professionsStr } }
  );

  const createPayment = useCreatePayment();
  const { toast } = useToast();

  const handlePayment = async () => {
    try {
      await createPayment.mutateAsync({
        data: { testResultId }
      });
      toast({ title: "Payment successful!", description: "Your school matches are now unlocked." });
      refetchMatch();
    } catch (e) {
      toast({ title: "Payment failed", variant: "destructive" });
    }
  };

  if (!testResultId) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p>No test result specified.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const isUnlocked = matchData?.unlocked;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">Your Personalized Matches</h1>
            <p className="text-lg text-muted-foreground">Based on your child's AI Assessment Score: <span className="font-bold text-secondary">{testResult?.totalScore}</span></p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-primary border-b pb-2">Top Career Inclinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testResult?.professions.map((prof, i) => (
                <Card key={i} className="bg-primary/5 border-none shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2">{prof.name}</h3>
                    <p className="text-sm text-muted-foreground">{prof.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-primary border-b pb-2">Recommended Schools</h2>
            
            {!isUnlocked ? (
              <Card className="border-none shadow-xl overflow-hidden bg-white text-center">
                <CardContent className="p-12">
                  <div className="w-20 h-20 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">Unlock Full School Report</h3>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Get access to a detailed list of schools in your city perfectly aligned with your child's potential, complete with contact info and parent reviews.
                  </p>
                  
                  <div className="bg-muted/50 p-6 rounded-xl max-w-sm mx-auto mb-8">
                    <p className="text-sm text-muted-foreground mb-2">One-time payment</p>
                    <p className="text-4xl font-bold text-primary mb-4">₹99</p>
                    <div className="flex justify-center gap-4 text-primary/40">
                      <span>UPI</span>
                      <span>Cards</span>
                      <span>NetBanking</span>
                    </div>
                  </div>
                  
                  <Button 
                    size="lg" 
                    className="w-full max-w-sm h-14 text-lg bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    onClick={handlePayment}
                    disabled={createPayment.isPending}
                  >
                    {createPayment.isPending ? "Processing..." : "Pay ₹99 & Unlock"}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {matchData?.schools.map(school => (
                  <Link key={school.id} href={`/schools/${school.id}`}>
                    <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow border-border">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-primary font-serif mb-1">{school.name}</h3>
                            <p className="text-sm text-muted-foreground">{school.city}</p>
                          </div>
                          <div className="flex items-center gap-1 bg-secondary/10 px-2 py-1 rounded text-secondary font-medium text-sm">
                            <span>★</span> {school.averageRating.toFixed(1)}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{school.description}</p>
                        <div className="mt-4 pt-4 border-t">
                          <p className="text-xs font-medium text-primary mb-2">Aligned with:</p>
                          <div className="flex flex-wrap gap-2">
                            {school.professions.filter(p => professionsStr.includes(p)).map(p => (
                              <span key={p} className="text-xs px-2 py-1 bg-secondary/20 text-secondary-foreground rounded-full font-medium">
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

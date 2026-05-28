import { useParams } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useGetSchool, useListReviews, useCreateReview } from "@workspace/api-client-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";
import { Textarea } from "@/components/ui/textarea";

export default function SchoolDetail() {
  const { id } = useParams<{ id: string }>();
  const schoolId = parseInt(id || "0");
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  
  const { data: school, isLoading: isSchoolLoading } = useGetSchool(schoolId, {
    query: { enabled: !!schoolId }
  });
  
  const { data: reviews, isLoading: isReviewsLoading, refetch: refetchReviews } = useListReviews({
    schoolId
  }, { query: { enabled: !!schoolId } });

  const createReview = useCreateReview();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast({ title: "Please log in to submit a review", variant: "destructive" });
      return;
    }
    
    try {
      await createReview.mutateAsync({
        data: { schoolId, rating, comment }
      });
      toast({ title: "Review submitted successfully!" });
      setComment("");
      setRating(5);
      refetchReviews();
    } catch (e) {
      toast({ title: "Failed to submit review", variant: "destructive" });
    }
  };

  if (isSchoolLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="animate-pulse flex space-x-4">
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!school) return <div>School not found</div>;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <div className="bg-primary/5 py-12 border-b">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-32 h-32 bg-white rounded-xl shadow-sm flex items-center justify-center p-4 border shrink-0">
                {school.logoUrl ? (
                  <img src={school.logoUrl} alt={school.name} className="max-w-full max-h-full object-contain" />
                ) : (
                  <span className="text-3xl font-serif text-primary font-bold text-center leading-none">{school.name.charAt(0)}</span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                  <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary">{school.name}</h1>
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                    <span className="text-secondary text-xl">★</span>
                    <span className="font-bold text-lg">{school.averageRating.toFixed(1)}</span>
                    <span className="text-muted-foreground text-sm">({school.reviewCount} reviews)</span>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-4">{school.city}</p>
                <div className="flex flex-wrap gap-2">
                  {school.professions.map((p) => (
                    <span key={p} className="text-sm px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container px-4 mx-auto py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-serif font-bold text-primary mb-4">About the School</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{school.description}</p>
              </section>

              <section>
                <h2 className="text-2xl font-serif font-bold text-primary mb-6">Parent Reviews</h2>
                
                <div className="space-y-6 mb-10">
                  {isReviewsLoading ? (
                    <div className="h-32 bg-muted animate-pulse rounded-lg"></div>
                  ) : reviews?.length === 0 ? (
                    <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
                  ) : (
                    reviews?.map((review) => (
                      <Card key={review.id} className="border-none shadow-sm">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-primary">{review.parentName}</span>
                            <div className="flex text-secondary">
                              {Array(5).fill(0).map((_, i) => (
                                <span key={i} className={i < review.rating ? "opacity-100" : "opacity-30"}>★</span>
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground/80 mb-3">{new Date(review.createdAt).toLocaleDateString()}</p>
                          <p className="text-foreground">{review.comment}</p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-xl">Write a Review</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Rating</label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              className={`text-2xl transition-colors ${rating >= star ? "text-secondary" : "text-muted"}`}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Experience</label>
                        <Textarea 
                          required
                          value={comment}
                          onChange={e => setComment(e.target.value)}
                          placeholder="Share your thoughts about this school..."
                          className="min-h-[100px]"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        disabled={!isAuthenticated || createReview.isPending}
                        className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                      >
                        {createReview.isPending ? "Submitting..." : "Submit Review"}
                      </Button>
                      {!isAuthenticated && (
                        <p className="text-xs text-muted-foreground mt-2">You must be logged in to leave a review.</p>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </section>
            </div>

            <div>
              <Card className="sticky top-24 border-none shadow-md">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {school.phone && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Phone</p>
                      <p className="font-medium">{school.phone}</p>
                    </div>
                  )}
                  {school.email && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Email</p>
                      <p className="font-medium">{school.email}</p>
                    </div>
                  )}
                  {school.website && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Website</p>
                      <a href={school.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                        Visit Website
                      </a>
                    </div>
                  )}
                  <div className="pt-4 mt-4 border-t">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Request Callback
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

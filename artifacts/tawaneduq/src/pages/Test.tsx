import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth";
import { useGenerateTest, useSubmitTest, useCreateStudent, useListStudents } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Test() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, user } = useAuth();
  
  const [step, setStep] = useState<"setup" | "test" | "results">("setup");
  const [selectedGrade, setSelectedGrade] = useState<string>("");
  const [studentId, setStudentId] = useState<number | undefined>();
  const [studentName, setStudentName] = useState("");
  
  const { data: students } = useListStudents({ query: { enabled: isAuthenticated && user?.role === "parent" } });
  const createStudent = useCreateStudent();
  
  const [testData, setTestData] = useState<any>(null);
  const { refetch: generateTest, isFetching: isGenerating } = useGenerateTest(
    { grade: parseInt(selectedGrade || "0"), studentId },
    { query: { enabled: false } }
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<{questionId: number, selectedOption: number}>>([]);
  
  const submitTest = useSubmitTest();
  const [testResult, setTestResult] = useState<any>(null);

  const handleStartTest = async () => {
    if (!selectedGrade) return;
    
    let currentStudentId = studentId;
    
    if (isAuthenticated && user?.role === "parent" && studentName && !studentId) {
      try {
        const newStudent = await createStudent.mutateAsync({
          data: { name: studentName, grade: parseInt(selectedGrade) }
        });
        currentStudentId = newStudent.id;
        setStudentId(newStudent.id);
      } catch (e) {
        console.error("Failed to create student", e);
      }
    }
    
    const { data } = await generateTest();
    if (data) {
      setTestData(data);
      setStep("test");
      setCurrentQuestionIndex(0);
      setAnswers([]);
    }
  };

  const handleAnswer = async (optionIndex: number) => {
    if (!testData) return;
    
    const currentQ = testData.questions[currentQuestionIndex];
    const newAnswers = [...answers, { questionId: currentQ.id, selectedOption: optionIndex }];
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < testData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Submit
      try {
        const result = await submitTest.mutateAsync({
          data: {
            testId: testData.id,
            studentId,
            answers: newAnswers
          }
        });
        setTestResult(result);
        setStep("results");
      } catch (e) {
        console.error("Failed to submit test", e);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl mx-auto">
          
          {step === "setup" && (
            <Card className="border-none shadow-lg">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-3xl font-serif text-primary">AI Career Assessment</CardTitle>
                <CardDescription className="text-lg mt-2">Let's discover your child's potential</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isAuthenticated && user?.role === "parent" && (
                  <div className="space-y-4">
                    <label className="text-sm font-medium">Select or Add Student</label>
                    {students && students.length > 0 ? (
                      <Select value={studentId?.toString()} onValueChange={(v) => {
                        if (v === "new") {
                          setStudentId(undefined);
                        } else {
                          const id = parseInt(v);
                          setStudentId(id);
                          const s = students.find(x => x.id === id);
                          if (s) setSelectedGrade(s.grade.toString());
                        }
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a student" />
                        </SelectTrigger>
                        <SelectContent>
                          {students.map(s => (
                            <SelectItem key={s.id} value={s.id.toString()}>{s.name} (Grade {s.grade})</SelectItem>
                          ))}
                          <SelectItem value="new">+ Add new student</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : null}
                    
                    {(!students?.length || studentId === undefined) && (
                      <input 
                        type="text" 
                        placeholder="Student Name" 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        value={studentName}
                        onChange={e => setStudentName(e.target.value)}
                      />
                    )}
                  </div>
                )}
                
                <div className="space-y-4">
                  <label className="text-sm font-medium">Select Grade</label>
                  <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Grade (1-12)" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({length: 12}, (_, i) => i + 1).map(g => (
                        <SelectItem key={g} value={g.toString()}>Grade {g}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full h-12 text-lg bg-secondary text-secondary-foreground hover:bg-secondary/90" 
                  onClick={handleStartTest}
                  disabled={!selectedGrade || isGenerating || submitTest.isPending}
                >
                  {isGenerating ? "Generating Test..." : "Start Assessment"}
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === "test" && testData && (
            <div className="space-y-8">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Question {currentQuestionIndex + 1} of {testData.questions.length}</span>
                  <span>{Math.round(((currentQuestionIndex) / testData.questions.length) * 100)}%</span>
                </div>
                <Progress value={((currentQuestionIndex) / testData.questions.length) * 100} className="h-2" />
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-none shadow-lg">
                    <CardHeader className="pb-8">
                      <CardTitle className="text-2xl leading-relaxed">
                        {testData.questions[currentQuestionIndex].text}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {testData.questions[currentQuestionIndex].options.map((opt: string, idx: number) => (
                        <Button 
                          key={idx} 
                          variant="outline" 
                          className="w-full justify-start h-auto py-4 px-6 text-left whitespace-normal border-primary/20 hover:border-primary hover:bg-primary/5 text-base"
                          onClick={() => handleAnswer(idx)}
                        >
                          {opt}
                        </Button>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {step === "results" && testResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-none shadow-xl overflow-hidden">
                <div className="bg-primary text-primary-foreground p-8 text-center relative overflow-hidden">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="w-32 h-32 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-6 relative z-10 border-4 border-secondary"
                  >
                    <span className="text-5xl font-bold font-serif text-secondary">{testResult.totalScore}</span>
                  </motion.div>
                  <h2 className="text-3xl font-serif font-bold relative z-10">Assessment Complete!</h2>
                  <p className="text-primary-foreground/80 mt-2 relative z-10">Here are the top professions aligned with these results:</p>
                </div>
                
                <CardContent className="p-8 space-y-6">
                  {testResult.professions.map((prof: any, i: number) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                      className="p-4 rounded-lg bg-muted/50 border border-border"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-lg font-bold text-primary">{prof.name}</h4>
                        <span className="text-sm font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                          {Math.round(prof.score * 100)}% Match
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{prof.description}</p>
                    </motion.div>
                  ))}
                </CardContent>
                <CardFooter className="p-8 pt-0">
                  <Button 
                    className="w-full h-14 text-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md"
                    onClick={() => setLocation(`/match?testResultId=${testResult.id}`)}
                  >
                    Find Matching Schools
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}

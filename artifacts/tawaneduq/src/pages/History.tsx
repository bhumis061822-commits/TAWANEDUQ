import { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";
import { useListHistory, useGetHistoryStats } from "@workspace/api-client-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";

const COLORS = ['#293b6e', '#f29c38', '#4b65a3', '#f7bd71', '#1a264a'];

export default function History() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  const { data: historyData } = useListHistory({
    query: { enabled: isAuthenticated }
  });

  const { data: statsData } = useGetHistoryStats({
    query: { enabled: isAuthenticated }
  });

  if (isLoading || !isAuthenticated) {
    return null; // Will redirect
  }

  const chartData = statsData?.professionBreakdown.map(stat => ({
    name: profName(stat.profession),
    value: stat.count
  })) || [];

  function profName(p: string) {
    return p; // can add mapping if needed
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container px-4 mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-serif font-bold text-primary mb-2">Activity Dashboard</h1>
            <p className="text-muted-foreground">Track your assessments and insights over time.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="text-primary-foreground/80 font-medium mb-2">Total Assessments</h3>
                <p className="text-4xl font-bold">{statsData?.totalTests || 0}</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm bg-secondary text-secondary-foreground">
              <CardContent className="p-6">
                <h3 className="text-secondary-foreground/80 font-medium mb-2">Schools Unlocked</h3>
                <p className="text-4xl font-bold">{statsData?.totalSchoolsGenerated || 0}</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 h-[160px]">
                <h3 className="text-muted-foreground font-medium mb-2 text-sm">Top Inclinations</h3>
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={45}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                    No data yet
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-md overflow-hidden">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="text-xl font-serif text-primary">Recent Activity</CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Student</th>
                    <th className="px-6 py-4 font-medium">Grade</th>
                    <th className="px-6 py-4 font-medium">Top Professions</th>
                    <th className="px-6 py-4 font-medium">Matches</th>
                  </tr>
                </thead>
                <tbody>
                  {historyData?.map((record) => (
                    <tr key={record.id} className="bg-white border-b border-border hover:bg-muted/20">
                      <td className="px-6 py-4">{new Date(record.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4 font-medium text-foreground">{record.studentName}</td>
                      <td className="px-6 py-4">Grade {record.grade}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {record.professions.slice(0, 2).map(p => (
                            <span key={p} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">{p}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {record.schoolsGenerated > 0 ? (
                          <span className="text-secondary font-medium">{record.schoolsGenerated} unlocked</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {historyData?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                        No activity found. Take your first assessment!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

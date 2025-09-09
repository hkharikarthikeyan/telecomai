import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Download, 
  Calendar,
  TrendingUp,
  FileText,
  AlertTriangle
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Reports = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("all");

  // Mock historical data
  const historicalPredictions = [
    {
      id: 1,
      date: "2024-01-15",
      time: "14:30",
      component: "Router-A-001",
      faultProbability: 85,
      severity: "High",
      status: "Confirmed",
      description: "Packet loss prediction - Network congestion detected",
      actualOutcome: "Outage occurred at 16:45"
    },
    {
      id: 2,
      date: "2024-01-14",
      time: "09:15",
      component: "Switch-B-012",
      faultProbability: 67,
      severity: "Medium",
      status: "Prevented",
      description: "Latency spike prediction - Proactive maintenance scheduled",
      actualOutcome: "Maintenance completed, no outage"
    },
    {
      id: 3,
      date: "2024-01-13",
      time: "22:45",
      component: "Server-C-003",
      faultProbability: 92,
      severity: "Critical",
      status: "Confirmed",
      description: "Hardware failure prediction - Disk array degradation",
      actualOutcome: "Hardware replaced, minimal downtime"
    },
    {
      id: 4,
      date: "2024-01-12",
      time: "11:20",
      component: "Router-D-004",
      faultProbability: 45,
      severity: "Low",
      status: "False Positive",
      description: "Minor temperature variance - Cooling system check",
      actualOutcome: "No action required, resolved automatically"
    },
    {
      id: 5,
      date: "2024-01-11",
      time: "16:30",
      component: "Switch-E-015",
      faultProbability: 78,
      severity: "High",
      status: "Confirmed",
      description: "Port failure prediction - Interface errors increasing",
      actualOutcome: "Port replaced during maintenance window"
    }
  ];

  const filteredData = historicalPredictions.filter(item => {
    const matchesSearch = item.component.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === "all" || item.severity.toLowerCase() === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "critical":
      case "high":
        return "risk-high";
      case "medium":
        return "risk-medium";
      case "low":
        return "risk-low";
      default:
        return "risk-low";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-destructive/10 text-destructive";
      case "prevented":
        return "bg-success/10 text-success";
      case "false positive":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Historical predictions and performance analysis</p>
        </div>
        <Button className="btn-hero">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Predictions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">87.3%</div>
            <p className="text-xs text-muted-foreground">+2.4% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prevented Outages</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">34</div>
            <p className="text-xs text-muted-foreground">Saved ~$2.1M in downtime</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">MTTR Improvement</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">-45%</div>
            <p className="text-xs text-muted-foreground">Mean time to resolution</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Historical Predictions</CardTitle>
          <CardDescription>Search and filter past fault predictions and outcomes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by component or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>

          {/* Data Table */}
          <div className="rounded-md border">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/30">
                  <tr>
                    <th className="text-left p-4 font-medium">Date & Time</th>
                    <th className="text-left p-4 font-medium">Component</th>
                    <th className="text-left p-4 font-medium">Probability</th>
                    <th className="text-left p-4 font-medium">Severity</th>
                    <th className="text-left p-4 font-medium">Status</th>
                    <th className="text-left p-4 font-medium">Description</th>
                    <th className="text-left p-4 font-medium">Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr key={item.id} className={`border-b hover:bg-muted/20 ${index % 2 === 0 ? 'bg-background' : 'bg-muted/5'}`}>
                      <td className="p-4">
                        <div className="font-mono text-xs">
                          <div>{item.date}</div>
                          <div className="text-muted-foreground">{item.time}</div>
                        </div>
                      </td>
                      <td className="p-4 font-medium">{item.component}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="text-lg font-bold">{item.faultProbability}%</div>
                          <div className={`h-2 w-16 rounded-full overflow-hidden bg-muted`}>
                            <div 
                              className={`h-full ${item.faultProbability >= 80 ? 'bg-destructive' : item.faultProbability >= 50 ? 'bg-warning' : 'bg-success'}`}
                              style={{ width: `${item.faultProbability}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge className={getSeverityColor(item.severity)}>
                          {item.severity}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="p-4 max-w-xs">
                        <div className="truncate" title={item.description}>
                          {item.description}
                        </div>
                      </td>
                      <td className="p-4 max-w-xs">
                        <div className="truncate text-muted-foreground" title={item.actualOutcome}>
                          {item.actualOutcome}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredData.length} of {historicalPredictions.length} predictions
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp, 
  Server,
  Activity,
  Wifi,
  Bell
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const Dashboard = () => {
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: "network_logs_2024_01.csv", size: "2.4 MB", status: "processed" },
    { id: 2, name: "fault_data_2024_02.json", size: "1.8 MB", status: "processing" },
  ]);

  const mockData = [
    { id: 1, timestamp: "2024-01-15 10:30", source: "Router-A-001", severity: "High", message: "Packet loss detected", risk: "high" },
    { id: 2, timestamp: "2024-01-15 09:45", source: "Switch-B-012", severity: "Medium", message: "Latency spike observed", risk: "medium" },
    { id: 3, timestamp: "2024-01-15 08:15", source: "Server-C-003", severity: "Low", message: "CPU usage normal", risk: "low" },
  ];

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Network Dashboard</h1>
          <p className="text-muted-foreground">Monitor and predict network faults in real-time</p>
        </div>
        <Button className="btn-hero">
          <Upload className="mr-2 h-4 w-4" />
          Upload Logs
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Health</CardTitle>
            <Activity className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">98.7%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">12</div>
            <p className="text-xs text-muted-foreground">3 critical, 9 medium</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Predicted Faults</CardTitle>
            <TrendingUp className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">3</div>
            <p className="text-xs text-muted-foreground">Next 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uptime</CardTitle>
            <Server className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">99.9%</div>
            <p className="text-xs text-muted-foreground">30-day average</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Alerts
            </CardTitle>
            <CardDescription>Critical network events requiring attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="border-destructive/50 bg-destructive/5">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertTitle className="text-destructive">High Risk Detected</AlertTitle>
              <AlertDescription>
                Potential outage predicted for Router-A-001 in the next 6 hours. Immediate maintenance recommended.
              </AlertDescription>
            </Alert>
            
            <Alert className="border-warning/50 bg-warning/5">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertTitle className="text-warning">Medium Risk Alert</AlertTitle>
              <AlertDescription>
                Increased latency detected on Switch-B-012. Monitor for potential escalation.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        <Card>
          <CardHeader>
            <CardTitle>Fault Risk Assessment</CardTitle>
            <CardDescription>AI-powered predictions for network components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-destructive"></div>
                  <span className="font-medium">Router-A-001</span>
                </div>
                <Badge className="risk-high">High Risk</Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-warning"></div>
                  <span className="font-medium">Switch-B-012</span>
                </div>
                <Badge className="risk-medium">Medium Risk</Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-success"></div>
                  <span className="font-medium">Server-C-003</span>
                </div>
                <Badge className="risk-low">Low Risk</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Upload and Table */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upload Section */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Upload Network Logs</CardTitle>
            <CardDescription>Upload CSV or JSON files for analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">CSV, JSON (MAX. 10MB)</p>
                </div>
                <Input type="file" className="hidden" accept=".csv,.json" />
              </label>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Recent Uploads</h4>
              {uploadedFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                  <div className="flex-1 truncate">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{file.size}</p>
                  </div>
                  <Badge variant={file.status === "processed" ? "default" : "secondary"}>
                    {file.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Network Events</CardTitle>
            <CardDescription>Real-time network monitoring data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Timestamp</th>
                    <th className="text-left p-2">Source</th>
                    <th className="text-left p-2">Message</th>
                    <th className="text-left p-2">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {mockData.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-muted/50">
                      <td className="p-2 font-mono text-xs">{item.timestamp}</td>
                      <td className="p-2 font-medium">{item.source}</td>
                      <td className="p-2">{item.message}</td>
                      <td className="p-2">
                        <Badge className={`risk-${item.risk}`}>
                          {item.risk === "high" ? "High" : item.risk === "medium" ? "Medium" : "Low"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Fault Trends Visualization
          </CardTitle>
          <CardDescription>Network performance metrics over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg border-2 border-dashed border-muted">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium text-muted-foreground">Chart Visualization</p>
              <p className="text-sm text-muted-foreground">Interactive fault trend charts will be displayed here</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  RefreshCw,
  Zap,
  Clock,
  Target
} from "lucide-react";

const Prediction = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Mock prediction data
  const predictions = [
    {
      id: 1,
      component: "Router-A-001",
      riskScore: 85,
      timeToFailure: "6 hours",
      confidence: 92,
      reasons: [
        "Increasing packet loss rate (0.2% → 0.8%)",
        "CPU utilization trending upward (75% → 89%)",
        "Memory fragmentation detected",
        "Similar pattern observed in historical data"
      ],
      recommendations: [
        "Schedule immediate maintenance window",
        "Prepare backup routing configuration",
        "Monitor closely for next 2 hours"
      ]
    },
    {
      id: 2,
      component: "Switch-B-012",
      riskScore: 67,
      timeToFailure: "18 hours",
      confidence: 78,
      reasons: [
        "Port error rate increasing on interfaces 1-4",
        "Temperature fluctuations in housing",
        "SNMP timeout events increasing"
      ],
      recommendations: [
        "Plan maintenance for next 12 hours",
        "Check physical connections",
        "Verify environmental conditions"
      ]
    },
    {
      id: 3,
      component: "Server-C-003",
      riskScore: 23,
      timeToFailure: "> 7 days",
      confidence: 85,
      reasons: [
        "All metrics within normal ranges",
        "Recent performance improvements",
        "No historical failure patterns"
      ],
      recommendations: [
        "Continue normal monitoring",
        "No immediate action required"
      ]
    }
  ];

  const runAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 3000);
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "risk-high";
    if (score >= 50) return "risk-medium";
    return "risk-low";
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return "High Risk";
    if (score >= 50) return "Medium Risk";
    return "Low Risk";
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fault Prediction</h1>
          <p className="text-muted-foreground">AI-powered analysis of network component health</p>
        </div>
        <Button 
          onClick={runAnalysis} 
          disabled={isAnalyzing}
          className="btn-hero"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Brain className="mr-2 h-4 w-4" />
              Run Analysis
            </>
          )}
        </Button>
      </div>

      {/* Analysis Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            AI Analysis Status
          </CardTitle>
          <CardDescription>Real-time machine learning model performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Model Accuracy</span>
                <span className="text-sm font-medium">87.3%</span>
              </div>
              <Progress value={87.3} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Data Processing</span>
                <span className="text-sm font-medium">{isAnalyzing ? "Running..." : "Complete"}</span>
              </div>
              <Progress value={isAnalyzing ? 45 : 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Confidence Level</span>
                <span className="text-sm font-medium">High</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prediction Results */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Prediction Results</h2>
        
        {predictions.map((prediction) => (
          <Card key={prediction.id} className="card-hover">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${
                    prediction.riskScore >= 80 ? 'bg-destructive' : 
                    prediction.riskScore >= 50 ? 'bg-warning' : 'bg-success'
                  }`} />
                  {prediction.component}
                </CardTitle>
                <Badge className={getRiskColor(prediction.riskScore)}>
                  {getRiskLabel(prediction.riskScore)}
                </Badge>
              </div>
              <CardDescription>
                AI-powered fault prediction analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Risk Metrics */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Risk Score</span>
                  </div>
                  <div className="text-2xl font-bold">
                    {prediction.riskScore}%
                  </div>
                  <Progress value={prediction.riskScore} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Time to Failure</span>
                  </div>
                  <div className="text-2xl font-bold">
                    {prediction.timeToFailure}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Confidence</span>
                  </div>
                  <div className="text-2xl font-bold">
                    {prediction.confidence}%
                  </div>
                  <Progress value={prediction.confidence} className="h-2" />
                </div>
              </div>

              {/* Analysis Details */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Risk Factors
                  </h4>
                  <ul className="space-y-2">
                    {prediction.reasons.map((reason, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {prediction.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t">
                <Button size="sm" variant="outline">
                  View Details
                </Button>
                <Button size="sm" variant="outline">
                  Export Report
                </Button>
                {prediction.riskScore >= 50 && (
                  <Button size="sm" className="bg-warning text-warning-foreground hover:bg-warning/90">
                    Create Ticket
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Prediction;
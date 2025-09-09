import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Shield, Zap, BarChart3, Network } from "lucide-react";
import heroImage from "@/assets/hero-network.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-black/20" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              AI-Powered Network
              <span className="block text-accent">Fault Predictor</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/90">
              Revolutionize your telecom network monitoring with advanced AI algorithms. 
              Predict network faults before they occur, minimize downtime, and ensure 
              optimal service reliability for your customers.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/dashboard">
                <Button size="lg" className="btn-hero group">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Advanced Network Intelligence
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Leverage cutting-edge AI to transform your network operations and prevent outages before they impact your customers.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <Card className="p-8 card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <dt className="mt-4 text-xl font-semibold text-foreground">Predictive Analytics</dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">
                  Advanced machine learning algorithms analyze network patterns to predict potential failures up to 24 hours in advance.
                </dd>
              </Card>
              
              <Card className="p-8 card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                  <Zap className="h-6 w-6 text-accent-foreground" />
                </div>
                <dt className="mt-4 text-xl font-semibold text-foreground">Real-time Monitoring</dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">
                  Continuous monitoring of network performance with instant alerts and automated response recommendations.
                </dd>
              </Card>
              
              <Card className="p-8 card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success">
                  <BarChart3 className="h-6 w-6 text-success-foreground" />
                </div>
                <dt className="mt-4 text-xl font-semibold text-foreground">Performance Insights</dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">
                  Comprehensive reporting and analytics to optimize network performance and reduce operational costs.
                </dd>
              </Card>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to revolutionize your network?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Join leading telecom companies using AI-powered fault prediction to ensure network reliability.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/dashboard">
              <Button size="lg" className="btn-hero">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
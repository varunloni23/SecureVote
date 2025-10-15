import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Eye, Zap, Vote, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Immutable vote records with cryptographic verification ensuring tamper-proof elections."
    },
    {
      icon: Lock,
      title: "Anonymous Voting",
      description: "Privacy-preserving technology that maintains voter anonymity while ensuring vote integrity."
    },
    {
      icon: Eye,
      title: "Complete Transparency",
      description: "Real-time audit trails and public verification of all election processes and results."
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Automated smart contract tabulation delivers verified results immediately after voting ends."
    }
  ];

  const stats = [
    { label: "Active Voters", value: "12,847" },
    { label: "Elections Held", value: "156" },
    { label: "Votes Cast", value: "98,432" },
    { label: "Success Rate", value: "99.9%" }
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e5e7eb' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Secure. Transparent.
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Democratic.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Revolutionary blockchain voting system for local governance. 
              Ensuring every vote counts with immutable transparency and unbreakable security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/vote">
                  <Vote className="mr-2 h-5 w-5" />
                  Cast Your Vote
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <Link to="/admin">
                  <Users className="mr-2 h-5 w-5" />
                  Admin Portal
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-0 bg-gradient-to-br from-card to-muted">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Choose SecureVote?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built on cutting-edge blockchain technology to deliver the most secure and transparent voting experience.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-muted">
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary-foreground mb-6">
              Ready to Experience the Future of Voting?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Join thousands of voters who trust SecureVote for transparent, secure local governance.
            </p>
            <Button 
              asChild 
              size="lg" 
              variant="secondary" 
              className="text-lg px-8 bg-white text-primary hover:bg-white/90"
            >
              <Link to="/vote">
                Get Started Today
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
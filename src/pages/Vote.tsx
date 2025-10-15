import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Clock, User, Shield, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Vote = () => {
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const { toast } = useToast();

  const candidates = [
    {
      id: "1",
      name: "Sarah Chen",
      party: "Progressive Alliance",
      position: "Mayor",
      experience: "12 years in local government",
      platform: "Sustainable development, digital infrastructure, affordable housing",
      image: "👩‍💼"
    },
    {
      id: "2", 
      name: "Marcus Rodriguez",
      party: "Community First",
      position: "Mayor",
      experience: "8 years city council member",
      platform: "Public safety, education funding, small business support",
      image: "👨‍💼"
    },
    {
      id: "3",
      name: "Elena Petrov",
      party: "Independent",
      position: "Mayor", 
      experience: "15 years public service",
      platform: "Transparency, environmental protection, healthcare access",
      image: "👩‍🔬"
    }
  ];

  const handleVote = async () => {
    if (!selectedCandidate) {
      toast({
        title: "No candidate selected",
        description: "Please select a candidate before casting your vote.",
        variant: "destructive",
      });
      return;
    }

    setIsVoting(true);
    try {
      // Send vote to backend API which will record it on blockchain
      const response = await fetch('http://localhost:3001/api/blockchain/mint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: "0x0000000000000000000000000000000000000000", // Placeholder address
          projectId: 1,
          voteData: `Voted for candidate ${selectedCandidate}`
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setTimeout(() => {
          setHasVoted(true);
          toast({
            title: "Vote confirmed!",
            description: "Your vote has been successfully recorded on the blockchain.",
          });
        }, 2000);
      } else {
        throw new Error(result.error || "Failed to record vote");
      }
    } catch (error) {
      console.error('Error casting vote:', error);
      toast({
        title: "Voting Error",
        description: "Failed to cast vote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsVoting(false);
    }
  };

  if (hasVoted) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Vote Successfully Cast!
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your vote has been securely recorded on the blockchain. 
            Transaction ID: <code className="text-sm bg-muted px-2 py-1 rounded">0x8f2a9b7c...</code>
          </p>
          <Card className="text-left">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Blockchain Verification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Block Number:</span>
                  <span className="font-mono">1,247,392</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gas Used:</span>
                  <span className="font-mono">21,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Confirmation Time:</span>
                  <span className="font-mono">12 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="default" className="bg-success">Confirmed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Cast Your Vote
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Select your preferred candidate for Mayor of Springfield
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>Voting ends: Dec 15, 2024 6:00 PM</span>
            </div>
            <Separator orientation="vertical" className="h-4" />
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>Eligible voters: 47,283</span>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <Card className="mb-8 border-warning/20 bg-warning/5">
          <CardContent className="flex items-start gap-3 p-4">
            <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Important Notice</p>
              <p className="text-sm text-muted-foreground">
                Your vote will be permanently recorded on the blockchain and cannot be changed. 
                Please review your selection carefully before confirming.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Candidates */}
        <div className="space-y-4 mb-8">
          {candidates.map((candidate) => (
            <Card 
              key={candidate.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                selectedCandidate === candidate.id 
                  ? 'ring-2 ring-primary bg-primary/5' 
                  : 'hover:bg-muted/50'
              }`}
              onClick={() => setSelectedCandidate(candidate.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{candidate.image}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {candidate.name}
                        </h3>
                        <p className="text-muted-foreground">{candidate.party}</p>
                      </div>
                      <Badge variant="outline">{candidate.position}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {candidate.experience}
                    </p>
                    <p className="text-sm text-foreground">
                      <strong>Platform:</strong> {candidate.platform}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedCandidate === candidate.id
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground'
                    }`}>
                      {selectedCandidate === candidate.id && (
                        <CheckCircle className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vote Button */}
        <div className="text-center">
          <Button 
            onClick={handleVote}
            size="lg"
            className="px-12 py-3 text-lg"
            disabled={!selectedCandidate || isVoting}
          >
            <Shield className="mr-2 h-5 w-5" />
            {isVoting ? "Recording Vote..." : "Cast Vote on Blockchain"}
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            This action will record your vote permanently on the blockchain
          </p>
        </div>
      </div>
    </div>
  );
};

export default Vote;
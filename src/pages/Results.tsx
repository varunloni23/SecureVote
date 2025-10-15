import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { 
  Trophy, 
  Users, 
  Shield, 
  Download, 
  ExternalLink, 
  Clock,
  CheckCircle,
  BarChart3
} from "lucide-react";

const Results = () => {
  const results = [
    {
      id: "1",
      name: "Sarah Chen",
      party: "Progressive Alliance",
      votes: 12847,
      percentage: 45.6,
      image: "👩‍💼",
      status: "leading"
    },
    {
      id: "2",
      name: "Marcus Rodriguez", 
      party: "Community First",
      votes: 9523,
      percentage: 33.8,
      image: "👨‍💼",
      status: "second"
    },
    {
      id: "3",
      name: "Elena Petrov",
      party: "Independent",
      votes: 5786,
      percentage: 20.6,
      image: "👩‍🔬",
      status: "third"
    }
  ];

  const totalVotes = results.reduce((sum, candidate) => sum + candidate.votes, 0);
  const turnoutRate = 59.6;
  const eligibleVoters = 47283;

  const blockchainData = {
    totalBlocks: 1247398,
    transactionHash: "0x8f2a9b7c3d5e1f6a8b2c9e4d7f1a5b8c2e6f9a3d7b1e4c8f2a6b9d3e7f1a5c8b",
    lastUpdate: "2 minutes ago",
    confirmations: 156
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Live Election Results
        </h1>
        <p className="text-lg text-muted-foreground">
          Real-time results verified on blockchain - Mayor of Springfield
        </p>
      </div>

      {/* Status Banner */}
      <Card className="mb-8 border-success/20 bg-success/5">
        <CardContent className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Election Status: Live Counting</h3>
              <p className="text-sm text-muted-foreground">
                Last updated: {blockchainData.lastUpdate} • {blockchainData.confirmations} blockchain confirmations
              </p>
            </div>
          </div>
          <Badge className="bg-success">
            Live
          </Badge>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="border-0 bg-gradient-to-br from-card to-muted">
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{totalVotes.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Votes Cast</div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-card to-muted">
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{turnoutRate}%</div>
            <div className="text-sm text-muted-foreground">Voter Turnout</div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-card to-muted">
          <CardContent className="p-6 text-center">
            <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{blockchainData.totalBlocks.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Blockchain Height</div>
          </CardContent>
        </Card>
        <Card className="border-0 bg-gradient-to-br from-card to-muted">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">100%</div>
            <div className="text-sm text-muted-foreground">Precincts Reporting</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Mayoral Race Results
              </CardTitle>
              <CardDescription>
                Live vote count with blockchain verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {results.map((candidate, index) => (
                <div key={candidate.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{candidate.image}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-foreground">
                            {candidate.name}
                          </h3>
                          {index === 0 && (
                            <Badge className="bg-success">Leading</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{candidate.party}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-foreground">
                        {candidate.votes.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {candidate.percentage}%
                      </div>
                    </div>
                  </div>
                  <Progress value={candidate.percentage} className="h-3" />
                  {index < results.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Detailed Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Precinct Breakdown</CardTitle>
              <CardDescription>
                Vote distribution across all precincts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { precinct: "Downtown", chen: 2847, rodriguez: 1523, petrov: 986 },
                  { precinct: "Northside", chen: 3215, rodriguez: 2876, petrov: 1432 },
                  { precinct: "Westfield", chen: 2983, rodriguez: 2234, petrov: 1287 },
                  { precinct: "Southgate", chen: 1956, rodriguez: 1765, petrov: 1098 },
                  { precinct: "Eastwood", chen: 1846, rodriguez: 1125, petrov: 983 }
                ].map((precinct, index) => (
                  <div key={index} className="p-3 bg-muted/50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">{precinct.precinct}</h4>
                      <Badge variant="outline">
                        {(precinct.chen + precinct.rodriguez + precinct.petrov).toLocaleString()} votes
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium">{precinct.chen.toLocaleString()}</div>
                        <div className="text-muted-foreground">Chen</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{precinct.rodriguez.toLocaleString()}</div>
                        <div className="text-muted-foreground">Rodriguez</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{precinct.petrov.toLocaleString()}</div>
                        <div className="text-muted-foreground">Petrov</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Blockchain Verification */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Blockchain Verification
              </CardTitle>
              <CardDescription>
                Cryptographic proof of election integrity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Transaction Hash</Label>
                  <div className="text-xs font-mono bg-muted p-2 rounded break-all">
                    {blockchainData.transactionHash}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Block Height:</span>
                  <span className="text-sm font-mono">{blockchainData.totalBlocks.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Confirmations:</span>
                  <span className="text-sm font-mono">{blockchainData.confirmations}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Gas Used:</span>
                  <span className="text-sm font-mono">421,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Network:</span>
                  <Badge variant="outline">Ethereum</Badge>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                <ExternalLink className="mr-2 h-4 w-4" />
                View on Etherscan
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Export Results</CardTitle>
              <CardDescription>
                Download verified election data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                CSV Report
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Blockchain Proof
              </Button>
              <Button variant="outline" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Official Certificate
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Election Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-success rounded-full" />
                <div className="text-sm">
                  <div className="font-medium">Polls Closed</div>
                  <div className="text-muted-foreground">6:00 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-success rounded-full" />
                <div className="text-sm">
                  <div className="font-medium">Counting Started</div>
                  <div className="text-muted-foreground">6:05 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <div className="text-sm">
                  <div className="font-medium">Live Updates</div>
                  <div className="text-muted-foreground">Ongoing</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Results;
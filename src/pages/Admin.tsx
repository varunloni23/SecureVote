import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Users, 
  Vote, 
  Shield, 
  Plus, 
  Search, 
  Download,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

const Admin = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const electionStats = [
    { label: "Total Registered Voters", value: "47,283", icon: Users, color: "text-blue-600" },
    { label: "Votes Cast", value: "28,156", icon: Vote, color: "text-green-600" },
    { label: "Turnout Rate", value: "59.6%", icon: TrendingUp, color: "text-purple-600" },
    { label: "Blockchain Confirmations", value: "28,156", icon: Shield, color: "text-orange-600" }
  ];

  const recentVotes = [
    { id: "0x8f2a9b7c...", timestamp: "2 min ago", status: "confirmed", block: 1247392 },
    { id: "0x3d8e5f1a...", timestamp: "3 min ago", status: "confirmed", block: 1247391 },
    { id: "0x9c4b2e7f...", timestamp: "5 min ago", status: "pending", block: null },
    { id: "0x1a6d8e3c...", timestamp: "7 min ago", status: "confirmed", block: 1247390 },
    { id: "0x5e9f2a8b...", timestamp: "8 min ago", status: "confirmed", block: 1247389 }
  ];

  const registeredVoters = [
    { id: "V001", name: "John Doe", email: "john@example.com", status: "verified", registered: "2024-01-15" },
    { id: "V002", name: "Jane Smith", email: "jane@example.com", status: "verified", registered: "2024-01-16" },
    { id: "V003", name: "Bob Johnson", email: "bob@example.com", status: "pending", registered: "2024-01-17" },
    { id: "V004", name: "Alice Brown", email: "alice@example.com", status: "verified", registered: "2024-01-18" },
    { id: "V005", name: "Charlie Wilson", email: "charlie@example.com", status: "verified", registered: "2024-01-19" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Election Administration
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage voters, monitor blockchain activity, and oversee election integrity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {electionStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-0 bg-gradient-to-br from-card to-muted">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`p-2 rounded-lg bg-background ${stat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="voters">Voters</TabsTrigger>
          <TabsTrigger value="candidates">Candidates</TabsTrigger>
          <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Blockchain Activity
                </CardTitle>
                <CardDescription>
                  Latest vote transactions on the blockchain
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentVotes.map((vote, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          vote.status === 'confirmed' ? 'bg-success' : 'bg-warning'
                        }`} />
                        <div>
                          <p className="text-sm font-mono">{vote.id}</p>
                          <p className="text-xs text-muted-foreground">{vote.timestamp}</p>
                        </div>
                      </div>
                      <Badge variant={vote.status === 'confirmed' ? 'default' : 'secondary'}>
                        {vote.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Election Controls</CardTitle>
                <CardDescription>
                  Manage the current election cycle
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Election Status</Label>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-success">Active</Badge>
                    <span className="text-sm text-muted-foreground">Ends in 2 days, 14 hours</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button className="w-full" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Results
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Shield className="mr-2 h-4 w-4" />
                    Verify Blockchain Integrity
                  </Button>
                  <Button className="w-full" variant="destructive">
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Emergency Stop
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="voters" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Registered Voters</CardTitle>
                  <CardDescription>
                    Manage voter registration and verification
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Voter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search voters..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="space-y-2">
                {registeredVoters.map((voter) => (
                  <div key={voter.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium">{voter.name}</p>
                        <p className="text-sm text-muted-foreground">{voter.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={voter.status === 'verified' ? 'default' : 'secondary'}>
                        {voter.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{voter.registered}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="candidates" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Candidate Management</CardTitle>
                  <CardDescription>
                    Add and manage election candidates
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Candidate
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Candidate Name</Label>
                  <Input id="name" placeholder="Enter candidate name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="party">Political Party</Label>
                  <Input id="party" placeholder="Enter party affiliation" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="platform">Platform Summary</Label>
                <Textarea id="platform" placeholder="Enter candidate platform..." />
              </div>
              <Button className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Register Candidate
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blockchain" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Blockchain Network Status
              </CardTitle>
              <CardDescription>
                Monitor blockchain health and vote transactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-success">Online</div>
                  <div className="text-sm text-muted-foreground">Network Status</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold">1,247,392</div>
                  <div className="text-sm text-muted-foreground">Current Block</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold">12s</div>
                  <div className="text-sm text-muted-foreground">Avg Block Time</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold">Recent Transactions</h4>
                {recentVotes.map((vote, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {vote.status === 'confirmed' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Clock className="h-4 w-4 text-warning" />
                      )}
                      <div>
                        <p className="text-sm font-mono">{vote.id}</p>
                        {vote.block && (
                          <p className="text-xs text-muted-foreground">Block #{vote.block}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={vote.status === 'confirmed' ? 'default' : 'secondary'}>
                        {vote.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{vote.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Admin;
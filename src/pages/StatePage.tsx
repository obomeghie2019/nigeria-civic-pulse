import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { NIGERIAN_STATES } from '@/data/states';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Search, MapPin, Users, Plus, ArrowLeft, Building, Zap, ShieldAlert, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface Community {
  id: string;
  stateId: string;
  name: string;
  description: string;
  members: number;
  category: 'Urban' | 'Suburban' | 'Rural';
}

const DEFAULT_COMMUNITIES: Community[] = [
  { id: 'central-area', stateId: 'fct', name: 'Central Area', description: 'The business heart of Abuja.', members: 1250, category: 'Urban' },
  { id: 'garki', stateId: 'fct', name: 'Garki', description: 'A bustling residential and commercial hub.', members: 3400, category: 'Urban' },
  { id: 'ikeja-gra', stateId: 'lagos', name: 'Ikeja GRA', description: 'An upscale residential area in the state capital.', members: 2100, category: 'Urban' },
  { id: 'lekki-phase-1', stateId: 'lagos', name: 'Lekki Phase 1', description: 'Modern residential and commercial community.', members: 5600, category: 'Urban' },
  { id: 'asaba-central', stateId: 'delta', name: 'Asaba Central', description: 'The main community in the state capital.', members: 1800, category: 'Urban' },
  { id: 'warri-north', stateId: 'delta', name: 'Warri North', description: 'Energetic community with strong industrial ties.', members: 2900, category: 'Suburban' },
];

const StatePage = () => {
  const { stateId } = useParams<{ stateId: string }>();
  const state = NIGERIAN_STATES.find(s => s.id === stateId);
  const [searchQuery, setSearchQuery] = useState('');
  const [customCommunities, setCustomCommunities] = useLocalStorage<Community[]>('custom-communities', []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCommunityName, setNewCommunityName] = useState('');
  const [newCommunityDesc, setNewCommunityDesc] = useState('');

  const allCommunities = useMemo(() => {
    return [...DEFAULT_COMMUNITIES, ...customCommunities].filter(c => c.stateId === stateId);
  }, [stateId, customCommunities]);

  const filteredCommunities = allCommunities.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCommunity = () => {
    if (!newCommunityName.trim()) {
      toast.error('Community name is required');
      return;
    }

    const newCommunity: Community = {
      id: newCommunityName.toLowerCase().replace(/\s+/g, '-'),
      stateId: stateId!,
      name: newCommunityName,
      description: newCommunityDesc || `A community in ${state?.name}`,
      members: 1,
      category: 'Suburban'
    };

    setCustomCommunities([...customCommunities, newCommunity]);
    setIsDialogOpen(false);
    setNewCommunityName('');
    setNewCommunityDesc('');
    toast.success(`${newCommunityName} community created!`);
  };

  if (!state) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">State not found</h2>
        <Link to="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-emerald-700 text-white py-16">
        <div className="container mx-auto px-4">
          <Link to="/" className="flex items-center text-emerald-100 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to States
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge className="bg-emerald-500 text-white border-none">
                  {state.region}
                </Badge>
                <span className="text-emerald-100 text-sm font-medium">Capital: {state.capital}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">{state.name} State</h1>
              <p className="mt-4 text-emerald-100 max-w-2xl text-lg">
                Connect with local communities across {state.name}. Share insights, 
                report local issues, and stay updated on community developments.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{allCommunities.length}</p>
                  <p className="text-emerald-200 text-xs uppercase tracking-wider">Communities</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-2xl font-bold">{allCommunities.reduce((acc, c) => acc + c.members, 0).toLocaleString()}</p>
                  <p className="text-emerald-200 text-xs uppercase tracking-wider">Members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-grow">
            <Card className="shadow-md mb-8">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="relative flex-grow w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      placeholder={`Search communities in ${state.name}...`}
                      className="pl-9 h-11"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto h-11 whitespace-nowrap">
                        <Plus className="w-4 h-4 mr-2" /> Add Community
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create New Community</DialogTitle>
                        <DialogDescription>
                          Can't find your community? Add it here to start the conversation.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Community Name</Label>
                          <Input 
                            id="name" 
                            placeholder="e.g. Obanikoro" 
                            value={newCommunityName}
                            onChange={(e) => setNewCommunityName(e.target.value)}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="desc">Description (Optional)</Label>
                          <Input 
                            id="desc" 
                            placeholder="Tell us about this community..." 
                            value={newCommunityDesc}
                            onChange={(e) => setNewCommunityDesc(e.target.value)}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddCommunity} className="bg-emerald-600 hover:bg-emerald-700">Create Community</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCommunities.map((community) => (
                <Link key={community.id} to={`/state/${stateId}/${community.id}`}>
                  <Card className="hover:border-emerald-500 transition-all group h-full">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="text-[10px] font-bold uppercase text-slate-500">
                          {community.category}
                        </Badge>
                        <div className="flex items-center text-slate-400 text-xs">
                          <Users className="w-3 h-3 mr-1" /> {community.members.toLocaleString()}
                        </div>
                      </div>
                      <CardTitle className="group-hover:text-emerald-700 transition-colors">{community.name}</CardTitle>
                      <CardDescription className="line-clamp-2">{community.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center gap-3 flex-wrap mt-4 text-xs font-medium text-slate-500">
                        <div className="flex items-center gap-1">
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-500" /> 12 Issues
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 text-emerald-500" /> 24 Ideas
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-red-500" /> 150 Likes
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
              
              {filteredCommunities.length === 0 && (
                <Card className="col-span-full py-12 text-center border-dashed">
                  <CardContent>
                    <Building className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900">No communities found</h3>
                    <p className="text-slate-500 mb-6">Be the first to start a conversation for this area.</p>
                    <Button onClick={() => setIsDialogOpen(true)} variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                      <Plus className="w-4 h-4 mr-2" /> Add {searchQuery || 'New'} Community
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">State Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <HighlightItem 
                  icon={<ShieldAlert className="w-4 h-4 text-red-500" />}
                  title="Security Alert"
                  desc="Increased patrols in capital area."
                />
                <HighlightItem 
                  icon={<Building className="w-4 h-4 text-blue-500" />}
                  title="Infrastructure"
                  desc="New bridge project commissioned."
                />
                <HighlightItem 
                  icon={<Zap className="w-4 h-4 text-amber-500" />}
                  title="Power Supply"
                  desc="Grid maintenance scheduled for Sat."
                />
              </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-100">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-900">Join the movement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-emerald-800 mb-4">
                  Help map out every community in {state.name}. Invite your neighbors to join the conversation.
                </p>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Share with Friends</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const HighlightItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="flex gap-3">
    <div className="mt-1">{icon}</div>
    <div>
      <p className="text-sm font-bold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500">{desc}</p>
    </div>
  </div>
);

export default StatePage;

import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { NIGERIAN_STATES } from '@/data/states';
import { useLocalStorage } from '@/hooks/use-local-storage';
import PostCard, { Post, PostType } from '@/components/community/PostCard';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List,
  PenLine,
  Lightbulb,
  ShieldAlert,
  Building2,
  AlertTriangle,
  HeartPulse,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const DEFAULT_POSTS: Post[] = [
  {
    id: 'p1',
    communityId: 'central-area',
    authorName: 'Adebayo K.',
    type: 'Security',
    title: 'New Street Lights Needed on Independence Ave',
    content: 'The stretch between the National Library and the Mosque is very dark at night. We need to petition the FCTA for better lighting to prevent petty crime.',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 8,
    urgency: 'Medium'
  },
  {
    id: 'p2',
    communityId: 'central-area',
    authorName: 'Zainab O.',
    type: 'Idea',
    title: 'Weekend Clean-up Exercise',
    content: 'Suggesting we organize a monthly community clean-up. We can start with the small park near the Secretariat. Who is in?',
    timestamp: '5 hours ago',
    likes: 45,
    comments: 12
  },
  {
    id: 'p3',
    communityId: 'central-area',
    authorName: 'Emeka N.',
    type: 'Infrastructure',
    title: 'Pothole Alert: Herbert Macaulay Way',
    content: 'Large pothole developing right after the underpass. Already saw one car damaged this morning. Be careful!',
    timestamp: 'Yesterday',
    likes: 18,
    comments: 5,
    urgency: 'High'
  }
];

const CommunityPage = () => {
  const { stateId, communityId } = useParams<{ stateId: string, communityId: string }>();
  const state = NIGERIAN_STATES.find(s => s.id === stateId);
  const [posts, setPosts] = useLocalStorage<Post[]>('community-posts', DEFAULT_POSTS);
  const [activeTab, setActiveTab] = useState('All');
  const [isPostDialogOpen, setIsPostDialogOpen] = useState(false);
  
  // New post state
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostType, setNewPostType] = useState<PostType>('Idea');
  const [newPostUrgency, setNewPostUrgency] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const filteredPosts = useMemo(() => {
    let result = posts.filter(p => p.communityId === communityId);
    if (activeTab !== 'All') {
      result = result.filter(p => p.type === activeTab);
    }
    return result.sort((a, b) => (a.timestamp.includes('ago') ? -1 : 1));
  }, [posts, communityId, activeTab]);

  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error('Title and content are required');
      return;
    }

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      communityId: communityId!,
      authorName: 'Guest User',
      type: newPostType,
      title: newPostTitle,
      content: newPostContent,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      urgency: newPostType === 'Security' || newPostType === 'Infrastructure' ? newPostUrgency : undefined
    };

    setPosts([newPost, ...posts]);
    setIsPostDialogOpen(false);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostType('Idea');
    toast.success('Post shared with the community!');
  };

  if (!state) return null;

  const communityName = communityId?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Community Banner */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <Link to={`/state/${stateId}`} className="flex items-center text-slate-500 hover:text-emerald-600 mb-4 transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Communities in {state.name}
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-start gap-4">
              <div className="bg-emerald-600 p-3 rounded-2xl text-white mt-1">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{communityName}</h1>
                <div className="flex items-center gap-3 flex-wrap mt-1 text-slate-500 text-sm">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> 1,250 Members
                  </span>
                  <span className="flex items-center gap-1">
                    <PenLine className="w-4 h-4" /> {filteredPosts.length} Posts
                  </span>
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-none">
                    {state.name}
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Dialog open={isPostDialogOpen} onOpenChange={setIsPostDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex-grow md:flex-grow-0 h-11 px-6 font-semibold shadow-sm">
                    <Plus className="w-5 h-5 mr-2" /> Share Something
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">Share with {communityName}</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-6 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="type" className="font-bold">What are you sharing?</Label>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        <TypeOption selected={newPostType === 'Idea'} onClick={() => setNewPostType('Idea')} icon={<Lightbulb className="w-4 h-4" />} label="Idea" />
                        <TypeOption selected={newPostType === 'Security'} onClick={() => setNewPostType('Security')} icon={<ShieldAlert className="w-4 h-4" />} label="Security" />
                        <TypeOption selected={newPostType === 'Infrastructure'} onClick={() => setNewPostType('Infrastructure')} icon={<Building2 className="w-4 h-4" />} label="Infra" />
                        <TypeOption selected={newPostType === 'Challenge'} onClick={() => setNewPostType('Challenge')} icon={<AlertTriangle className="w-4 h-4" />} label="Challenge" />
                        <TypeOption selected={newPostType === 'Amenities'} onClick={() => setNewPostType('Amenities')} icon={<HeartPulse className="w-4 h-4" />} label="Amenities" />
                      </div>
                    </div>
                    
                    {(newPostType === 'Security' || newPostType === 'Infrastructure') && (
                      <div className="grid gap-2">
                        <Label htmlFor="urgency" className="font-bold text-red-600 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" /> Urgency Level
                        </Label>
                        <Select value={newPostUrgency} onValueChange={(v: any) => setNewPostUrgency(v)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select urgency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Low">Low - Informational</SelectItem>
                            <SelectItem value="Medium">Medium - Attention needed</SelectItem>
                            <SelectItem value="High">High - Critical / Action required</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <div className="grid gap-2">
                      <Label htmlFor="title" className="font-bold">Headline</Label>
                      <Input 
                        id="title" 
                        placeholder="Give your post a clear title" 
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                      />
                    </div>
                    
                    <div className="grid gap-2">
                      <Label htmlFor="content" className="font-bold">Details</Label>
                      <Textarea 
                        id="content" 
                        placeholder="Describe the issue, idea, or challenge in detail..." 
                        className="min-h-[120px]"
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsPostDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleCreatePost} className="bg-emerald-600 hover:bg-emerald-700">Post to Community</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button variant="outline" size="icon" className="h-11 w-11">
                <Filter className="w-5 h-5 text-slate-500" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Left - Categories */}
          <div className="w-full lg:w-64 space-y-2 lg:sticky lg:top-48 h-fit">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 px-3">Filter by Category</h3>
            <CategoryItem active={activeTab === 'All'} onClick={() => setActiveTab('All')} icon={<LayoutGrid className="w-4 h-4" />} label="All Posts" count={posts.filter(p => p.communityId === communityId).length} />
            <CategoryItem active={activeTab === 'Idea'} onClick={() => setActiveTab('Idea')} icon={<Lightbulb className="w-4 h-4 text-amber-500" />} label="Ideas" count={posts.filter(p => p.communityId === communityId && p.type === 'Idea').length} />
            <CategoryItem active={activeTab === 'Security'} onClick={() => setActiveTab('Security')} icon={<ShieldAlert className="w-4 h-4 text-red-500" />} label="Security" count={posts.filter(p => p.communityId === communityId && p.type === 'Security').length} />
            <CategoryItem active={activeTab === 'Infrastructure'} onClick={() => setActiveTab('Infrastructure')} icon={<Building2 className="w-4 h-4 text-blue-500" />} label="Infrastructure" count={posts.filter(p => p.communityId === communityId && p.type === 'Infrastructure').length} />
            <CategoryItem active={activeTab === 'Challenge'} onClick={() => setActiveTab('Challenge')} icon={<AlertTriangle className="w-4 h-4 text-orange-500" />} label="Challenges" count={posts.filter(p => p.communityId === communityId && p.type === 'Challenge').length} />
            <CategoryItem active={activeTab === 'Amenities'} onClick={() => setActiveTab('Amenities')} icon={<HeartPulse className="w-4 h-4 text-purple-500" />} label="Amenities" count={posts.filter(p => p.communityId === communityId && p.type === 'Amenities').length} />
          </div>

          {/* Main Feed */}
          <div className="flex-grow max-w-2xl mx-auto w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">{activeTab === 'All' ? 'Recent Activity' : `${activeTab} Feed`}</h2>
              <div className="flex gap-1 bg-slate-200 p-1 rounded-lg">
                <Button variant="ghost" size="icon" className="h-8 w-8 bg-white shadow-sm"><List className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500"><LayoutGrid className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="space-y-4">
              {filteredPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
              
              {filteredPosts.length === 0 && (
                <Card className="py-20 text-center border-dashed bg-transparent">
                  <CardContent>
                    <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">No posts yet</h3>
                    <p className="text-slate-500 mb-6">Be the first to share something with this community.</p>
                    <Button onClick={() => setIsPostDialogOpen(true)} className="bg-emerald-600">Create a Post</Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar Right - Community Info */}
          <div className="w-full lg:w-80 space-y-6 lg:sticky lg:top-48 h-fit">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About Community</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connecting residents of {communityName} to improve local infrastructure, 
                  security, and social amenities through collaborative action.
                </p>
                <div className="pt-4 border-t space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Founded</span>
                    <span className="font-medium">March 2024</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Moderators</span>
                    <span className="font-medium">3 active</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white border-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4 text-emerald-400">
                  <Info className="w-5 h-5" />
                  <h3 className="font-bold">Community Rules</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex gap-2"><span>1.</span> Be respectful to neighbors</li>
                  <li className="flex gap-2"><span>2.</span> Verify security reports</li>
                  <li className="flex gap-2"><span>3.</span> No political campaigning</li>
                  <li className="flex gap-2"><span>4.</span> Focus on community growth</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const CategoryItem = ({ active, onClick, icon, label, count }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, count: number }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
      active 
        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' 
        : 'text-slate-600 hover:bg-white hover:shadow-sm'
    }`}
  >
    <div className="flex items-center gap-3">
      {icon}
      {label}
    </div>
    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
      {count}
    </span>
  </button>
);

const TypeOption = ({ selected, onClick, icon, label }: { selected: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all gap-1 ${
      selected 
        ? 'border-emerald-600 bg-emerald-50 text-emerald-700' 
        : 'border-slate-100 text-slate-500 hover:border-slate-200'
    }`}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase">{label}</span>
  </button>
);

export default CommunityPage;

import { Heart, MessageSquare, Share2, MoreHorizontal, ShieldAlert, Building2, Lightbulb, TriangleAlert, HeartPulse } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export type PostType = 'Idea' | 'Security' | 'Infrastructure' | 'Amenities' | 'Challenge';

export interface Post {
  id: string;
  communityId: string;
  authorName: string;
  authorAvatar?: string;
  type: PostType;
  title: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  urgency?: 'Low' | 'Medium' | 'High';
}

const PostCard = ({ post }: { post: Post }) => {
  const getTypeIcon = (type: PostType) => {
    switch (type) {
      case 'Idea': return <Lightbulb className="w-3.5 h-3.5" />;
      case 'Security': return <ShieldAlert className="w-3.5 h-3.5" />;
      case 'Infrastructure': return <Building2 className="w-3.5 h-3.5" />;
      case 'Challenge': return <TriangleAlert className="w-3.5 h-3.5" />;
      case 'Amenities': return <HeartPulse className="w-3.5 h-3.5" />;
      default: return <MessageSquare className="w-3.5 h-3.5" />;
    }
  };

  const getTypeStyles = (type: PostType) => {
    switch (type) {
      case 'Idea': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Security': return 'bg-red-100 text-red-700 border-red-200';
      case 'Infrastructure': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Challenge': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Amenities': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <Card className="mb-4 hover:border-slate-300 transition-colors">
      <CardHeader className="flex flex-row items-start justify-between p-4 pb-2">
        <div className="flex gap-3">
          <Avatar className="w-10 h-10 border border-slate-100">
            <AvatarImage src={post.authorAvatar} />
            <AvatarFallback className="bg-emerald-50 text-emerald-700 font-semibold">
              {post.authorName.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-bold text-slate-900 text-sm">{post.authorName}</h4>
              <Badge variant="outline" className={`text-[10px] py-0 px-1.5 flex items-center gap-1 font-bold uppercase ${getTypeStyles(post.type)}`}>
                {getTypeIcon(post.type)} {post.type}
              </Badge>
              {post.urgency === 'High' && (
                <Badge className="bg-red-600 text-white border-none text-[10px] py-0">URGENT</Badge>
              )}
            </div>
            <p className="text-xs text-slate-400">{post.timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </CardHeader>
      
      <CardContent className="p-4 pt-2 pb-2">
        <h3 className="font-bold text-slate-900 mb-2">{post.title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>
      </CardContent>
      
      <CardFooter className="p-4 pt-2 flex items-center gap-6 border-t border-slate-50 mt-2">
        <button className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 transition-colors text-sm font-medium">
          <Heart className="w-4 h-4" /> {post.likes}
        </button>
        <button className="flex items-center gap-1.5 text-slate-500 hover:text-blue-500 transition-colors text-sm font-medium">
          <MessageSquare className="w-4 h-4" /> {post.comments}
        </button>
        <button className="flex items-center gap-1.5 text-slate-500 hover:text-emerald-500 transition-colors text-sm font-medium ml-auto">
          <Share2 className="w-4 h-4" />
        </button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;

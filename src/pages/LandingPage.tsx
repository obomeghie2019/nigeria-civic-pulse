import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NIGERIAN_STATES } from '@/data/states';
import { Search, MapPin, Shield, Building2, Users2, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStates = NIGERIAN_STATES.filter(state =>
    state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    state.capital.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/0dfe4bc8-fa89-499b-b241-494193abde03/community-first-hero-banner-60e7fe5b-1782909887972.webp"
            alt="Nigerian Community"
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-emerald-500 hover:bg-emerald-600 text-white border-none py-1 px-3">
              Community First Nigeria
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Know, Share, and Build Your <span className="text-emerald-400">Immediate Community</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl">
              Stay connected with your roots from anywhere in the world. Discuss security, 
              infrastructure, and social amenities in your local community.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search for your state..."
                  className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-slate-400 backdrop-blur-md focus:bg-white focus:text-slate-900 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="h-12 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                Find Community
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">37</p>
              <p className="text-slate-500 text-sm">States & FCT</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">774+</p>
              <p className="text-slate-500 text-sm">Communities</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">50k+</p>
              <p className="text-slate-500 text-sm">Active Members</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">10k+</p>
              <p className="text-slate-500 text-sm">Issues Resolved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50" id="about">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Why Community First?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our platform enables Nigerians to bridge the gap between their current location 
            and their immediate hometown communities.
          </p>
        </div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Shield className="w-8 h-8 text-emerald-600" />}
            title="Security Updates"
            description="Get real-time security alerts and community watch updates from verified local residents."
          />
          <FeatureCard 
            icon={<Building2 className="w-8 h-8 text-emerald-600" />}
            title="Infrastructure Tracking"
            description="Share progress on local roads, schools, and hospitals. Hold authorities accountable."
          />
          <FeatureCard 
            icon={<Users2 className="w-8 h-8 text-emerald-600" />}
            title="Idea Exchange"
            description="Collaborate on community projects and share innovative ideas to improve local life."
          />
        </div>
      </section>

      {/* State Browser Section */}
      <section className="py-20 bg-white" id="states">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Explore Communities</h2>
            <p className="text-slate-600">Browse communities by state across Nigeria.</p>
          </div>
          <div className="hidden md:block">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Filter states..."
                className="pl-9 h-10 border-slate-200"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredStates.map((state) => (
            <Link key={state.id} to={`/state/${state.id}`}>
              <Card className="group hover:shadow-lg transition-all duration-300 border-slate-100 hover:border-emerald-200 cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-emerald-50 group-hover:bg-emerald-100 p-2 rounded-lg transition-colors">
                      <MapPin className="w-5 h-5 text-emerald-600" />
                    </div>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase tracking-wider">
                      {state.region}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {state.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">Capital: {state.capital}</p>
                  <div className="flex items-center text-emerald-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    View Communities <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
          {filteredStates.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-500">
              No states found matching your search.
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to make a difference in your community?</h2>
          <p className="text-emerald-50 mb-10 max-w-2xl mx-auto">
            Join thousands of Nigerians who are already sharing ideas and solving local challenges 
            together. Your community is waiting for your voice.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-emerald-700 hover:bg-emerald-50 h-12 px-10 font-bold rounded-full">
              Get Started Now
            </Button>
            <Button variant="outline" className="border-emerald-400 text-white hover:bg-emerald-500 h-12 px-10 font-bold rounded-full">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <Card className="border-none shadow-sm hover:shadow-md transition-all p-4 bg-white">
    <CardContent className="p-6 text-center">
      <div className="flex justify-center mb-6">
        <div className="p-4 bg-emerald-50 rounded-2xl">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-500 leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);

export default LandingPage;

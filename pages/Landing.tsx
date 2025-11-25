
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { TrackId } from '../types';
import { Terminal, Star, Zap, Shield, Code, Globe, Trophy, Check, Lock } from 'lucide-react';
import Button from '../components/Button';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { selectTrack } = useUser();

  const handleStart = () => {
    navigate('/learn');
  };

  const handleTrackSelect = (id: TrackId) => {
    selectTrack(id);
    navigate('/learn');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const LANDING_TRACKS = [
      { 
          id: 'python', 
          name: 'Python', 
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', 
          desc: 'Beginner Friendly' 
      },
      { 
          id: 'javascript', 
          name: 'JavaScript', 
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', 
          desc: 'Web Logic' 
      },
      { 
          id: 'html', 
          name: 'HTML', 
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', 
          desc: 'Structure' 
      },
      { 
          id: 'css', 
          name: 'CSS', 
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', 
          desc: 'Design & Styling' 
      }
  ];

  return (
     <div className="min-h-screen bg-white text-[#1A1A1A] font-nunito">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
            <div className="text-3xl font-extrabold text-[#00FF88] tracking-tighter flex items-center gap-2">
                <Code size={32} /> codeGO
            </div>
            <div className="hidden md:flex gap-6 font-bold text-gray-500 uppercase text-sm tracking-wide">
                <button onClick={() => scrollToSection('features')} className="hover:text-[#00C4FF] transition-colors focus:outline-none">Features</button>
                <button onClick={() => scrollToSection('courses')} className="hover:text-[#00C4FF] transition-colors focus:outline-none">Courses</button>
                <button onClick={() => scrollToSection('how-it-works')} className="hover:text-[#00C4FF] transition-colors focus:outline-none">How it Works</button>
            </div>
            <Button variant="primary" onClick={handleStart} className="!py-2 !px-6 !rounded-xl">
                Start Learning
            </Button>
        </nav>

        {/* Hero Section */}
        <header className="px-6 py-12 md:py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center md:text-left">
                <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight">
                    Learn Coding <br/>
                    <span className="text-[#00C4FF]">the Fun Way!</span>
                </h1>
                <p className="text-xl text-gray-500 font-medium max-w-lg mx-auto md:mx-0">
                    Master Python, JavaScript, HTML, and CSS with bite-sized, gamified lessons. No boring lectures, just code.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <button onClick={handleStart} className="bg-[#00FF88] hover:bg-[#00e676] text-[#1A1A1A] border-b-4 border-[#00c853] active:border-b-0 active:translate-y-1 font-extrabold py-4 px-10 rounded-2xl text-lg uppercase tracking-wide transition-all w-full sm:w-auto transform active:scale-95">
                        Start Learning Now
                    </button>
                    <button onClick={() => scrollToSection('courses')} className="bg-white hover:bg-gray-50 text-[#00C4FF] border-2 border-[#00C4FF] border-b-4 active:border-b-2 active:translate-y-0.5 font-extrabold py-4 px-10 rounded-2xl text-lg uppercase tracking-wide transition-all w-full sm:w-auto transform active:scale-95">
                        Explore Courses
                    </button>
                </div>
            </div>
            <div className="relative flex justify-center">
                {/* Abstract Code Illustration */}
                <div className="bg-[#00C4FF] rounded-full w-64 h-64 md:w-96 md:h-96 absolute top-0 opacity-10 blur-3xl animate-pulse"></div>
                <div className="relative z-10 bg-gray-900 rounded-3xl p-8 shadow-2xl border-4 border-gray-800 transform rotate-3 hover:rotate-0 transition-transform duration-500 max-w-sm w-full">
                     <div className="flex gap-2 mb-6">
                         <div className="w-3 h-3 rounded-full bg-red-500"></div>
                         <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                         <div className="w-3 h-3 rounded-full bg-green-500"></div>
                     </div>
                     <div className="space-y-3 font-mono text-sm md:text-base">
                         <div className="flex">
                             <span className="text-purple-400 mr-2">def</span>
                             <span className="text-blue-400">learn_to_code</span>
                             <span className="text-white">():</span>
                         </div>
                         <div className="pl-4 flex">
                             <span className="text-red-400 mr-2">while</span>
                             <span className="text-white">fun_level &lt; 100:</span>
                         </div>
                         <div className="pl-8 flex">
                             <span className="text-white">write_code()</span>
                         </div>
                         <div className="pl-8 flex">
                             <span className="text-white">gain_xp(</span>
                             <span className="text-orange-400">100</span>
                             <span className="text-white">)</span>
                         </div>
                         <div className="pl-8 flex">
                             <span className="text-green-400">print</span>
                             <span className="text-yellow-300">("You're awesome!")</span>
                         </div>
                     </div>
                </div>
            </div>
        </header>

        {/* Features Section */}
        <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
                {[
                    { title: "Interactive Lessons", icon: <Terminal size={32} />, desc: "Hands-on coding practice." },
                    { title: "Gamified XP & Levels", icon: <Star size={32} />, desc: "Addictive progress system." },
                    { title: "Instant Feedback", icon: <Zap size={32} />, desc: "Know if you're right instantly." },
                    { title: "No Login Needed", icon: <Shield size={32} />, desc: "Start learning in seconds." }
                ].map((f, i) => (
                    <div key={i} className="flex flex-col items-center text-center p-6 rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white">
                        <div className="text-[#00C4FF] mb-4 bg-blue-50 p-4 rounded-2xl">{f.icon}</div>
                        <h3 className="text-xl font-extrabold text-gray-800 mb-2">{f.title}</h3>
                        <p className="text-gray-500 font-bold">{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Tracks Section */}
        <section id="courses" className="py-20 px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-16">
                    Choose Your Path
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {LANDING_TRACKS.map(track => (
                        <div key={track.id} className="bg-white rounded-3xl p-6 border-2 border-gray-200 flex flex-col items-center text-center hover:-translate-y-1 transition-transform shadow-sm">
                            <img src={track.logo} alt={track.name} className="w-20 h-20 mb-4 object-contain" />
                            <h3 className="text-2xl font-extrabold text-gray-700 mb-1">{track.name}</h3>
                            <p className="text-gray-400 font-bold mb-6">{track.desc}</p>
                            <button 
                                onClick={() => handleTrackSelect(track.id as TrackId)}
                                className="w-full py-3 rounded-xl font-extrabold uppercase text-sm border-b-4 border-gray-200 hover:bg-gray-50 active:border-b-0 text-[#00C4FF] transition-all"
                            >
                                Start Track
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 px-6 max-w-5xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-16">
                How It Works
            </h2>
            <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-20 right-20 h-2 bg-gray-100 -z-10 rounded-full"></div>

                {[
                    { step: 1, title: 'Choose Track', icon: <Globe size={40} /> },
                    { step: 2, title: 'Learn & Code', icon: <Code size={40} /> },
                    { step: 3, title: 'Level Up', icon: <Trophy size={40} /> }
                ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center text-center bg-white p-4">
                        <div className="w-24 h-24 rounded-3xl bg-[#00FF88] flex items-center justify-center text-white text-4xl font-bold mb-6 border-b-4 border-[#00c853] shadow-xl">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-extrabold text-gray-700">{item.title}</h3>
                    </div>
                ))}
            </div>
        </section>

        {/* Progress System Preview */}
        <section className="py-20 px-6 bg-[#00C4FF] text-white overflow-hidden">
             <div className="max-w-4xl mx-auto text-center relative z-10">
                 <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Visualize Your Progress</h2>
                 <p className="text-xl font-bold mb-12 opacity-90">Watch your XP grow and streaks ignite as you learn.</p>
                 
                 <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl text-gray-800 max-w-2xl mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500 border-b-8 border-black/10">
                     <div className="flex justify-between items-center mb-8">
                         <div className="flex gap-4">
                             <div className="text-orange-500 font-bold flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full"><Zap size={20} fill="currentColor"/> 12 Days</div>
                             <div className="text-blue-500 font-bold flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full"><Star size={20} fill="currentColor"/> 1450 XP</div>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-gray-300"></div>
                     </div>
                     <div className="space-y-6">
                         <div className="space-y-2">
                             <div className="flex justify-between text-xs font-bold text-gray-400 uppercase">
                                 <span>Level 5 Progress</span>
                                 <span>80%</span>
                             </div>
                             <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                                 <div className="w-3/4 h-full bg-[#00FF88] rounded-full"></div>
                             </div>
                         </div>
                         <div className="flex justify-between gap-2 md:gap-4">
                             {[1,2,3,4].map(n => (
                                 <div key={n} className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold text-xl shadow-sm ${n < 4 ? 'bg-[#00C4FF] text-white border-b-4 border-blue-600' : 'bg-gray-100 text-gray-300 border-2 border-gray-200'}`}>
                                     {n < 4 ? <Check size={24} strokeWidth={4} /> : <Lock size={24}/>}
                                 </div>
                             ))}
                         </div>
                     </div>
                 </div>
             </div>
        </section>

        {/* User Benefits */}
        <section className="py-20 px-6 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-12">Why codeGO?</h2>
            <div className="grid md:grid-cols-2 gap-4">
                {[
                    "Learn coding easily",
                    "Designed for beginners",
                    "No boring theory",
                    "Level-up based learning",
                    "Free to use",
                    "Works on mobile"
                ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-lg font-bold text-gray-600 p-4 bg-gray-50 rounded-2xl border-2 border-transparent hover:border-gray-200 transition-colors">
                        <div className="bg-green-100 text-green-500 p-1 rounded-full"><Check size={20} strokeWidth={4} /></div>
                        {benefit}
                    </div>
                ))}
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-8">Start Your Coding Journey Today</h2>
            <button onClick={handleStart} className="bg-[#00C4FF] hover:bg-[#00b0e5] text-white border-b-4 border-[#0091bd] active:border-b-0 active:translate-y-1 font-extrabold py-5 px-16 rounded-2xl text-xl uppercase tracking-wide transition-all shadow-xl shadow-blue-200 transform active:scale-95">
                Start Learning Free
            </button>
        </section>

        {/* Footer */}
        <footer className="bg-[#1A1A1A] text-white py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2 text-3xl font-extrabold tracking-tighter">
                     <Code size={36} className="text-[#00FF88]" /> codeGO
                </div>
                <div className="flex gap-8 font-bold text-gray-400 uppercase text-sm">
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-white transition-colors focus:outline-none">Home</button>
                    <button onClick={() => navigate('/learn')} className="hover:text-white transition-colors focus:outline-none">Courses</button>
                    <button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors focus:outline-none">About</button>
                    <button onClick={() => alert('Contact us at support@codego.dev')} className="hover:text-white transition-colors focus:outline-none">Contact</button>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center md:text-left text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                 <p>&copy; {new Date().getFullYear()} codeGO. All rights reserved.</p>
                 <p className="opacity-50">Made using HTML, CSS & JavaScript only.</p>
            </div>
        </footer>
     </div>
  );
};

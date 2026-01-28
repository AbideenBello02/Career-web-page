import React, { useState } from 'react';
import { Code, Cloud, Network, Database, Award, Mail, Phone, MapPin, Linkedin, Github, ChevronRight, Server, Shield } from 'lucide-react';
import { profileData, skills, certifications, pythonProjects } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'Network Automation', 'Basic Python', 'Data Manipulation', 'Database Operations'];

  const filteredProjects = activeCategory === 'all' 
    ? pythonProjects 
    : pythonProjects.filter(project => project.category === activeCategory);

  const categoryIcons = {
    'Network Automation': Network,
    'Basic Python': Code,
    'Data Manipulation': Database,
    'Database Operations': Server
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {profileData.name}
            </h1>
            <nav className="hidden md:flex gap-6">
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#skills" className="text-slate-600 hover:text-blue-600 transition-colors">Skills</a>
              <a href="#projects" className="text-slate-600 hover:text-blue-600 transition-colors">Code Examples</a>
              <a href="#certifications" className="text-slate-600 hover:text-blue-600 transition-colors">Certifications</a>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Professional Summary Section */}
      <section id="about" className="relative py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{profileData.location}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{profileData.name}</h1>
            <p className="text-2xl md:text-3xl font-light mb-6 text-blue-100">{profileData.title}</p>
            <p className="text-lg md:text-xl text-blue-50 mb-8 leading-relaxed max-w-3xl mx-auto">
              {profileData.summary}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105">
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-all transform hover:scale-105">
                <Github className="w-4 h-4 mr-2" />
                View GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Technical Skills</h2>
            <p className="text-lg text-slate-600">Expertise across cloud, networking, and Python development</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {skills.map((skillSet, index) => {
              const iconMap = {
                'Cloud & Infrastructure': Cloud,
                'Networking': Network,
                'Programming': Code,
                'DevOps & Monitoring': Server
              };
              const Icon = iconMap[skillSet.category] || Code;
              
              return (
                <Card key={index} className="border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl text-slate-800">{skillSet.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {skillSet.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-600">
                          <ChevronRight className="w-4 h-4 text-cyan-500 mt-1 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Python Code Examples Section */}
      <section id="projects" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Python Code Examples</h2>
            <p className="text-lg text-slate-600">Practical implementations and automation scripts</p>
          </div>

          {/* Category Tabs */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  className={`transition-all ${
                    activeCategory === category 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white' 
                      : 'border-slate-300 text-slate-600 hover:border-blue-400'
                  }`}
                >
                  {category === 'all' ? 'All' : category}
                </Button>
              ))}
            </div>
          </div>

          {/* Project Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {filteredProjects.map((project) => {
              const Icon = categoryIcons[project.category] || Code;
              return (
                <Card key={project.id} className="border-slate-200 hover:shadow-xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-slate-800 mb-1">{project.title}</CardTitle>
                        <CardDescription className="text-slate-600">{project.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto mb-4">
                      <pre className="text-sm text-slate-100 font-mono">
                        <code>{project.code}</code>
                      </pre>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Professional Certifications</h2>
            <p className="text-lg text-slate-600">Industry-recognized credentials and achievements</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => {
              const iconMap = {
                'award': Award,
                'cloud': Cloud,
                'shield': Shield
              };
              const Icon = iconMap[cert.icon] || Award;
              
              return (
                <Card key={index} className="border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-slate-800">{cert.name}</CardTitle>
                    <CardDescription className="text-slate-600">{cert.issuer}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-500 font-medium">{cert.date}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
            <p className="text-lg text-slate-300 mb-8">Interested in working together? Reach out to discuss opportunities.</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-2 p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                <Mail className="w-8 h-8 text-cyan-400" />
                <p className="text-sm text-slate-300">Email</p>
                <a href={`mailto:${profileData.email}`} className="text-white font-medium hover:text-cyan-400 transition-colors">
                  {profileData.email}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2 p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                <Phone className="w-8 h-8 text-cyan-400" />
                <p className="text-sm text-slate-300">Phone</p>
                <a href={`tel:${profileData.phone}`} className="text-white font-medium hover:text-cyan-400 transition-colors">
                  {profileData.phone}
                </a>
              </div>
              <div className="flex flex-col items-center gap-2 p-6 bg-white/10 backdrop-blur-sm rounded-lg">
                <MapPin className="w-8 h-8 text-cyan-400" />
                <p className="text-sm text-slate-300">Location</p>
                <p className="text-white font-medium">{profileData.location}</p>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-8">
              <a 
                href={profileData.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all transform hover:scale-110"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href={profileData.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all transform hover:scale-110"
              >
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
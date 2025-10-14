import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Upload, History, HelpCircle, Image, TrendingUp, Shield } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    {
      icon: Upload,
      title: 'Upload Image',
      description: 'Upload cattle or buffalo images for breed identification',
      action: () => navigate('/upload'),
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: History,
      title: 'View History',
      description: 'Access your past breed predictions and results',
      action: () => navigate('/history'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: HelpCircle,
      title: 'Get Help',
      description: 'Learn how to use the app effectively',
      action: () => navigate('/help'),
      color: 'from-orange-500 to-amber-500'
    }
  ];

  const stats = [
    { icon: Image, label: 'Total Predictions', value: '0', color: 'text-emerald-600' },
    { icon: TrendingUp, label: 'Success Rate', value: '0%', color: 'text-blue-600' },
    { icon: Shield, label: 'Accuracy', value: 'High', color: 'text-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-lg text-gray-600">
            AI-powered cattle and buffalo breed recognition at your fingertips
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color.replace('text', 'from')} to-transparent bg-opacity-10`}>
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                onClick={feature.action}
              >
                <CardHeader>
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-gradient-to-r from-gray-900 to-gray-700 hover:from-gray-800 hover:to-gray-600 text-white transition-all duration-200"
                    onClick={feature.action}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-12">
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
            <CardContent className="py-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">About Bharat Pashudhan App</h3>
                  <p className="text-emerald-50 max-w-2xl">
                    Our AI-powered system helps Field Level Workers accurately identify cattle and buffalo breeds,
                    ensuring data integrity for better genetic improvement and targeted interventions.
                  </p>
                </div>
                <Button 
                  onClick={() => navigate('/help')}
                  className="bg-white text-emerald-600 hover:bg-gray-100 shadow-lg transition-colors duration-200"
                >
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
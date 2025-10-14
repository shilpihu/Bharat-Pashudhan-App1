import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import { getPredictionHistory, deletePrediction } from '../services/api';
import { Calendar, Trash2, Image as ImageIcon, AlertCircle, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';

const History = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    const response = await getPredictionHistory(user.id);
    
    if (response.success) {
      setHistory(response.data);
    } else {
      // Mock history data when backend is not ready
      const mockHistory = [
        {
          id: '1',
          breed: 'Gir Cow',
          confidence: '94.5%',
          description: 'Indigenous dairy breed from Gujarat',
          imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          timestamp: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '2',
          breed: 'Murrah Buffalo',
          confidence: '96.1%',
          description: 'High milk-producing buffalo breed',
          imageUrl: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          timestamp: new Date(Date.now() - 172800000).toISOString()
        },
        {
          id: '3',
          breed: 'Sahiwal Cow',
          confidence: '92.3%',
          description: 'Heat-tolerant dairy breed',
          imageUrl: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=400',
          createdAt: new Date(Date.now() - 259200000).toISOString(),
          timestamp: new Date(Date.now() - 259200000).toISOString()
        }
      ];
      
      setHistory(mockHistory);
      toast({
        title: 'Demo Mode',
        description: 'Showing sample history data. Backend API not available.',
      });
    }
    
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    const response = await deletePrediction(id);
    
    if (response.success) {
      setHistory(history.filter(item => item.id !== id));
      toast({
        title: 'Success',
        description: 'Prediction deleted successfully',
      });
    } else {
      toast({
        title: 'Error',
        description: response.error,
        variant: 'destructive',
      });
    }
    
    setDeleting(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Prediction History</h1>
          <p className="text-lg text-gray-600">View and manage your past breed identifications</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          </div>
        ) : history.length === 0 ? (
          <Card className="border-0 shadow-lg">
            <CardContent className="py-20">
              <div className="text-center">
                <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No History Found</h3>
                <p className="text-gray-600 mb-6">You haven't made any predictions yet</p>
                <Button
                  onClick={() => window.location.href = '/upload'}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
                >
                  Upload Your First Image
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item) => (
              <Card key={item.id} className="border-0 shadow-md hover:shadow-xl transition-shadow duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{item.breed || 'Unknown Breed'}</CardTitle>
                      <CardDescription className="flex items-center text-xs">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(item.createdAt || item.timestamp)}
                      </CardDescription>
                    </div>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          disabled={deleting === item.id}
                        >
                          {deleting === item.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Prediction?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this prediction from your history.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(item.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {item.imageUrl ? (
                    <div className="rounded-lg overflow-hidden mb-3 shadow-sm">
                      <img
                        src={item.imageUrl}
                        alt={item.breed}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center mb-3">
                      <ImageIcon className="w-12 h-12 text-gray-400" />
                    </div>
                  )}

                  <div className="space-y-2">
                    {item.confidence && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Confidence:</span>
                        <span className="font-semibold text-emerald-700">{item.confidence}</span>
                      </div>
                    )}
                    
                    {item.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
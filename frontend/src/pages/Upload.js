import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useToast } from '../hooks/use-toast';
import { uploadImage } from '../services/api';
import { Upload as UploadIcon, Image as ImageIcon, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Upload = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setResult(null);
        
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        toast({
          title: 'Invalid File',
          description: 'Please select an image file',
          variant: 'destructive',
        });
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast({
        title: 'No File Selected',
        description: 'Please select an image first',
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    
    // Try real API first, fallback to mock if endpoint doesn't exist
    const response = await uploadImage(selectedFile);
    
    if (response.success) {
      setResult(response.data);
      toast({
        title: 'Success',
        description: 'Breed identified successfully!',
      });
    } else {
      // Mock response when backend is not ready
      const mockBreeds = [
        {
          breed: 'Gir Cow',
          confidence: '94.5%',
          description: 'The Gir or Gyr is one of the principal Zebu breeds originating in India. It is known for its distinctive appearance, high milk production, and resistance to diseases.'
        },
        {
          breed: 'Sahiwal Cow',
          confidence: '92.3%',
          description: 'Sahiwal is a breed of Zebu cattle from the Punjab region. It is a heat-tolerant breed known for good milk production and is well-suited to tropical climates.'
        },
        {
          breed: 'Red Sindhi Cow',
          confidence: '89.7%',
          description: 'The Red Sindhi is a dairy breed of Zebu cattle originating in Pakistan. They are well adapted to tropical conditions and are known for their hardiness and milk production.'
        },
        {
          breed: 'Tharparkar Cow',
          confidence: '91.2%',
          description: 'Tharparkar is a dual-purpose breed from the Thar Desert region. It is known for its ability to thrive in arid conditions and produce good quality milk.'
        },
        {
          breed: 'Murrah Buffalo',
          confidence: '96.1%',
          description: 'The Murrah buffalo is a breed of water buffalo mainly kept for milk production. It originates from Haryana and Punjab states and is known for its high butterfat content.'
        },
        {
          breed: 'Jaffarabadi Buffalo',
          confidence: '88.9%',
          description: 'Jaffarabadi is a breed of water buffalo from Gujarat. It is primarily a dairy breed, known for its large size and high milk yield with good butterfat content.'
        }
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Random breed selection
      const randomBreed = mockBreeds[Math.floor(Math.random() * mockBreeds.length)];
      
      setResult({
        ...randomBreed,
        id: Date.now().toString(),
        imageUrl: preview,
        timestamp: new Date().toISOString()
      });
      
      toast({
        title: 'Success (Demo Mode)',
        description: 'Breed identified successfully! Note: Backend API not available, showing mock data.',
      });
    }
    
    setUploading(false);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Image</h1>
          <p className="text-lg text-gray-600">Upload a cattle or buffalo image for breed identification</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Select Image</CardTitle>
              <CardDescription>Choose a clear image of the animal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!preview ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all duration-200"
                >
                  <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Click to select an image</p>
                  <p className="text-sm text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden shadow-md">
                    <img src={preview} alt="Preview" className="w-full h-64 object-cover" />
                    <div className="absolute top-2 right-2">
                      <Button
                        onClick={handleReset}
                        variant="secondary"
                        size="sm"
                        className="bg-white hover:bg-gray-100"
                      >
                        Change
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>{selectedFile?.name}</span>
                  </div>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {selectedFile && !result && (
                <Button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md transition-all duration-200"
                >
                  {uploading ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      <UploadIcon className="w-4 h-4 mr-2" />
                      Identify Breed
                    </span>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Prediction Result</CardTitle>
              <CardDescription>AI-powered breed identification</CardDescription>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Upload an image to see results</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Identified Breed</h3>
                        <p className="text-2xl font-bold text-emerald-700 mb-2">
                          {result.breed || 'Unknown'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Confidence: <span className="font-semibold">{result.confidence || 'N/A'}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {result.description && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Breed Information</h4>
                      <p className="text-sm text-gray-700">{result.description}</p>
                    </div>
                  )}

                  <Button
                    onClick={handleReset}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white transition-colors duration-200"
                  >
                    Upload Another Image
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-6 border-0 shadow-md">
          <CardHeader>
            <CardTitle>Tips for Best Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Capture clear, well-lit images</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Focus on the animal's distinctive features</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Avoid blurry or distant shots</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Include full body view when possible</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Upload;
import React from 'react';
import Navbar from '../components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { HelpCircle, Upload, Image, CheckCircle, AlertCircle } from 'lucide-react';

const Help = () => {
  const faqs = [
    {
      question: 'What is Bharat Pashudhan App?',
      answer: 'Bharat Pashudhan App (BPA) is an AI-powered breed recognition system designed to help Field Level Workers accurately identify cattle and buffalo breeds. It uses advanced image recognition technology to minimize manual errors and ensure data integrity.'
    },
    {
      question: 'How do I upload an image for breed identification?',
      answer: 'Navigate to the Upload page, click on the upload area or drag and drop an image. Select a clear photo of the animal, then click "Identify Breed" to get instant results powered by our AI model.'
    },
    {
      question: 'What makes a good quality image?',
      answer: 'For best results, ensure the image is: well-lit with natural lighting, in focus and not blurry, captures the animal\'s distinctive features, taken from a side or front angle, and includes the full body when possible.'
    },
    {
      question: 'Which breeds can the system identify?',
      answer: 'Our system is trained to recognize the most common Indian cattle and buffalo breeds including indigenous breeds like Gir, Sahiwal, Red Sindhi, Tharparkar, and crossbreeds. The database is continuously updated to improve accuracy.'
    },
    {
      question: 'How accurate is the breed identification?',
      answer: 'Our AI model has been trained on thousands of images and achieves high accuracy rates. However, accuracy depends on image quality, lighting conditions, and how clearly the breed\'s distinctive features are visible.'
    },
    {
      question: 'Can I view my previous predictions?',
      answer: 'Yes! Go to the History page to see all your past breed identifications. You can view details of each prediction and delete records if needed.'
    },
    {
      question: 'What file formats are supported?',
      answer: 'The app supports common image formats including JPG, JPEG, and PNG. For best results, keep image file sizes under 10MB.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we take data security seriously. All uploaded images and predictions are stored securely and are only accessible to you through your account.'
    }
  ];

  const steps = [
    {
      icon: Upload,
      title: 'Step 1: Upload Image',
      description: 'Take or select a clear photo of the cattle or buffalo',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Image,
      title: 'Step 2: AI Analysis',
      description: 'Our AI system analyzes the image and identifies breed features',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: CheckCircle,
      title: 'Step 3: Get Results',
      description: 'Receive instant breed identification with confidence score',
      color: 'from-orange-500 to-amber-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Help & Support</h1>
          <p className="text-lg text-gray-600">Learn how to use the Bharat Pashudhan App effectively</p>
        </div>

        {/* How It Works */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">How It Works</CardTitle>
            <CardDescription>Simple 3-step process for breed identification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Best Practices */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Best Practices</CardTitle>
            <CardDescription>Tips for accurate breed identification</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Good Lighting</h4>
                  <p className="text-sm text-gray-600">Capture images in natural daylight for best results</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Clear Focus</h4>
                  <p className="text-sm text-gray-600">Ensure the animal is in sharp focus, not blurry</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Proper Angle</h4>
                  <p className="text-sm text-gray-600">Take photos from side or front view showing key features</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Full Body</h4>
                  <p className="text-sm text-gray-600">Include the entire animal when possible</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Common Issues */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Common Issues</CardTitle>
            <CardDescription>Troubleshooting tips</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Low Confidence Score</h4>
                  <p className="text-sm text-gray-600">Try uploading a clearer image with better lighting and angle</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Upload Failed</h4>
                  <p className="text-sm text-gray-600">Check your internet connection and ensure image size is under 10MB</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Breed Not Identified</h4>
                  <p className="text-sm text-gray-600">The breed might not be in our database or image quality is too low</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <HelpCircle className="w-6 h-6 mr-2 text-emerald-600" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
          <CardContent className="py-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Still Need Help?</h3>
            <p className="text-emerald-50 mb-4">Our support team is here to assist you</p>
            <p className="text-sm text-emerald-100">Contact: support@bharatpashudhan.gov.in</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Help;
"use client";

import { useState } from "react";
import { UploadButton, UploadDropzone } from "@/lib/uploadthing";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function UploadExample() {
  const [uploadedFiles, setUploadedFiles] = useState<{url: string, name: string, type: string}[]>([]);

  const handleUploadComplete = (res: any[], type: string) => {
    console.log("Files: ", res);
    const newFiles = res.map(file => ({
      url: file.url,
      name: file.name,
      type
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight mb-3">UploadThing + Next.js 15</h1>
        <p className="text-muted-foreground text-lg">A modern file upload example with image and PDF support</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Upload Files</CardTitle>
            <CardDescription>
              Choose between button or drag-and-drop upload styles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="dropzone" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="dropzone">Drag & Drop</TabsTrigger>
                <TabsTrigger value="button">Button Upload</TabsTrigger>
              </TabsList>
              
              <TabsContent value="dropzone" className="mt-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                    <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Images (Max 4MB)</h3>
                  </div>
                  <UploadDropzone
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => handleUploadComplete(res, "image")}
                    onUploadError={(error: Error) => {
                      console.error(`Upload error: ${error.message}`);
                    }}
                    className="border-2 border-dashed"
                  />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
                    <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">PDFs (Max 16MB)</h3>
                  </div>
                  <UploadDropzone
                    endpoint="pdfUploader"
                    onClientUploadComplete={(res) => handleUploadComplete(res, "pdf")}
                    onUploadError={(error: Error) => {
                      console.error(`Upload error: ${error.message}`);
                    }}
                    className="border-2 border-dashed"
                  />
                </div>
              </TabsContent>
              
              <TabsContent value="button" className="mt-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                    <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Image Upload</h3>
                  </div>
                  <UploadButton
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => handleUploadComplete(res, "image")}
                    onUploadError={(error: Error) => {
                      console.error(`Upload error: ${error.message}`);
                    }}
                  />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-blue-500 rounded-full animate-pulse" />
                    <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">PDF Upload</h3>
                  </div>
                  <UploadButton
                    endpoint="pdfUploader"
                    onClientUploadComplete={(res) => handleUploadComplete(res, "pdf")}
                    onUploadError={(error: Error) => {
                      console.error(`Upload error: ${error.message}`);
                    }}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Uploaded Files</CardTitle>
            <CardDescription>
              {uploadedFiles.length === 0 
                ? "Your uploaded files will appear here" 
                : `${uploadedFiles.length} file${uploadedFiles.length === 1 ? '' : 's'} uploaded`
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {uploadedFiles.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <svg
                  className="mx-auto h-12 w-12 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                <p>No files uploaded yet</p>
                <p className="text-sm mt-1">Upload some files to see them here</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <div 
                    key={index} 
                    className="group p-4 bg-secondary/50 hover:bg-secondary rounded-lg transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`p-2 rounded-lg ${
                        file.type === 'image' ? 'bg-green-500/10' : 'bg-blue-500/10'
                      }`}>
                        {file.type === 'image' ? (
                          <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground uppercase">{file.type}</p>
                      </div>
                    </div>
                    <a 
                      href={file.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="ml-2 px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                    >
                      View
                    </a>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
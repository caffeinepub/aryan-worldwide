import { useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetAllInquiries } from '../hooks/useQueries';
import LoginButton from '../components/auth/LoginButton';
import ProfileSetupModal from '../components/auth/ProfileSetupModal';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Mail, Building2, MessageSquare, User } from 'lucide-react';

export default function AdminInquiriesPage() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched: profileFetched,
  } = useGetCallerUserProfile();

  const {
    data: inquiries,
    isLoading: inquiriesLoading,
    error: inquiriesError,
  } = useGetAllInquiries();

  useEffect(() => {
    document.title = 'Admin - Inquiries - Aryan Worldwide';
  }, []);

  const showProfileSetup = isAuthenticated && !profileLoading && profileFetched && userProfile === null;

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-muted/30 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Admin Access Required</CardTitle>
            <CardDescription>Please log in to view inquiries</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <LoginButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showProfileSetup) {
    return <ProfileSetupModal />;
  }

  if (inquiriesError) {
    const errorMessage = inquiriesError instanceof Error ? inquiriesError.message : 'Unknown error';
    const isUnauthorized = errorMessage.includes('Unauthorized') || errorMessage.includes('admin');

    if (isUnauthorized) {
      return (
        <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-muted/30 px-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <AlertCircle className="mx-auto h-12 w-12 text-destructive mb-4" />
              <CardTitle className="text-2xl">Access Denied</CardTitle>
              <CardDescription>
                You don't have permission to view this page. Admin access is required.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <LoginButton />
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-amber-950/20 dark:via-orange-950/20 dark:to-rose-950/20 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Inquiries Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                {userProfile ? `Welcome, ${userProfile.name}` : 'Manage customer inquiries'}
              </p>
            </div>
            <LoginButton />
          </div>
        </div>
      </section>

      <section className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          {inquiriesLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : inquiries && inquiries.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">
                  All Inquiries <Badge variant="secondary" className="ml-2">{inquiries.length}</Badge>
                </h2>
              </div>
              <div className="grid gap-6">
                {inquiries.map((inquiry, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-muted-foreground" />
                            {inquiry.name}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {inquiry.email}
                          </CardDescription>
                        </div>
                        <Badge variant="outline">Inquiry #{inquiries.length - index}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {inquiry.company && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Building2 className="h-4 w-4" />
                          <span>{inquiry.company}</span>
                        </div>
                      )}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <MessageSquare className="h-4 w-4" />
                          Message
                        </div>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                          {inquiry.message}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium">No inquiries yet</p>
                <p className="text-sm text-muted-foreground">
                  Customer inquiries will appear here when submitted
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}

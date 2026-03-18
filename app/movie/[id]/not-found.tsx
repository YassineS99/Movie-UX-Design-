import Link from "next/link";
import { Film } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MovieNotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6">
        <Film className="w-24 h-24 mx-auto text-muted-foreground" />
        <h1 className="text-4xl font-bold text-foreground">Movie Not Found</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          The movie you are looking for does not exist or has been removed.
        </p>
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </main>
  );
}

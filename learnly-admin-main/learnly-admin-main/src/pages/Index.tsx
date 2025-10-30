import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { School, Plus, Grid3x3 } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      <div className="max-w-5xl mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <School className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            School Management System
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Efficiently manage and organize school information in one centralized platform
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="bg-card rounded-xl shadow-lg border border-border p-6 hover:shadow-xl transition-shadow">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <Plus className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">Add School</h2>
            <p className="text-muted-foreground mb-6">
              Register a new school with all essential details and documentation
            </p>
            <Button 
              onClick={() => navigate("/add-school")}
              className="w-full"
            >
              Get Started
            </Button>
          </div>

          <div className="bg-card rounded-xl shadow-lg border border-border p-6 hover:shadow-xl transition-shadow">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <Grid3x3 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">View Schools</h2>
            <p className="text-muted-foreground mb-6">
              Browse through all registered schools and their information
            </p>
            <Button 
              onClick={() => navigate("/schools")}
              variant="outline"
              className="w-full"
            >
              Browse Schools
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

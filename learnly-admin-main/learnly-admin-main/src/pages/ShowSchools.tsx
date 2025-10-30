import { useEffect, useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Loader2 } from "lucide-react";

interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: string;
  email_id: string;
  image: string;
}

const ShowSchools = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/getSchools");
      
      if (response.ok) {
        const data = await response.json();
        setSchools(data);
      } else {
        toast.error("Failed to fetch schools");
      }
    } catch (error) {
      toast.error("An error occurred while fetching schools");
      console.error("Error fetching schools:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading schools...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Registered Schools</h1>
          <p className="text-muted-foreground">
            {schools.length} {schools.length === 1 ? "school" : "schools"} found
          </p>
        </div>

        {schools.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No schools registered yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Add your first school to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schools.map((school) => (
              <Card 
                key={school.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-border group"
              >
                <div className="relative h-48 overflow-hidden bg-accent">
                  <img
                    src={school.image}
                    alt={school.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-1">
                    {school.name}
                  </h3>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                      <div>
                        <p className="line-clamp-1">{school.address}</p>
                        <p>{school.city}, {school.state}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                      <p>{school.contact}</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                      <p className="line-clamp-1">{school.email_id}</p>
                    </div>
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

export default ShowSchools;

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const schoolSchema = z.object({
  name: z.string().min(1, "School name is required").max(100),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  contact: z.string().min(1, "Contact number is required"),
  email_id: z.string().email("Invalid email address"),
  image: z.instanceof(FileList).refine((files) => files.length > 0, "Image is required"),
});

type SchoolFormData = z.infer<typeof schoolSchema>;

const AddSchool = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
  });

  const onSubmit = async (data: SchoolFormData) => {
    setIsSubmitting(true);
    
    try {
      // Step 1: Upload image to Lovable Cloud Storage
      const imageFile = data.image[0];
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('school-images')
        .upload(fileName, imageFile);

      if (uploadError) {
        toast.error("Failed to upload image. Please try again.");
        console.error("Upload error:", uploadError);
        return;
      }

      // Get public URL for the uploaded image
      const { data: { publicUrl } } = supabase.storage
        .from('school-images')
        .getPublicUrl(fileName);

      // Step 2: Send JSON POST request to backend with image URL
      const response = await fetch("http://localhost:5000/api/addSchool", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          address: data.address,
          city: data.city,
          state: data.state,
          contact: data.contact,
          email_id: data.email_id,
          image: publicUrl,
        }),
      });

      if (response.ok) {
        toast.success("School added successfully!");
        reset();
      } else {
        toast.error("Failed to add school. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Error adding school:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        <div className="bg-card rounded-xl shadow-lg border border-border p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Add New School</h1>
          <p className="text-muted-foreground mb-6">Fill in the details to register a new school</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">School Name *</Label>
              <Input
                id="name"
                {...register("name")}
                placeholder="Enter school name"
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                {...register("address")}
                placeholder="Enter full address"
                className={errors.address ? "border-destructive" : ""}
              />
              {errors.address && (
                <p className="text-sm text-destructive">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  {...register("city")}
                  placeholder="City"
                  className={errors.city ? "border-destructive" : ""}
                />
                {errors.city && (
                  <p className="text-sm text-destructive">{errors.city.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  {...register("state")}
                  placeholder="State"
                  className={errors.state ? "border-destructive" : ""}
                />
                {errors.state && (
                  <p className="text-sm text-destructive">{errors.state.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number *</Label>
              <Input
                id="contact"
                {...register("contact")}
                placeholder="Phone number"
                className={errors.contact ? "border-destructive" : ""}
              />
              {errors.contact && (
                <p className="text-sm text-destructive">{errors.contact.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email_id">Email Address *</Label>
              <Input
                id="email_id"
                type="email"
                {...register("email_id")}
                placeholder="school@example.com"
                className={errors.email_id ? "border-destructive" : ""}
              />
              {errors.email_id && (
                <p className="text-sm text-destructive">{errors.email_id.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">School Image *</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                {...register("image")}
                className={errors.image ? "border-destructive" : ""}
              />
              {errors.image && (
                <p className="text-sm text-destructive">{errors.image.message}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full mt-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding School...
                </>
              ) : (
                "Add School"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSchool;

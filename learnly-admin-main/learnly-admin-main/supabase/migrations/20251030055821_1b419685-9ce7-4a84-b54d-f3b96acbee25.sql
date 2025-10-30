-- Create storage bucket for school images
insert into storage.buckets (id, name, public)
values ('school-images', 'school-images', true);

-- Create RLS policies for school images bucket
CREATE POLICY "Anyone can view school images"
ON storage.objects FOR SELECT
USING (bucket_id = 'school-images');

CREATE POLICY "Anyone can upload school images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'school-images');
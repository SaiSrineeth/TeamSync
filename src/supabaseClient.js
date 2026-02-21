import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://hbgtqvpwxecarfyqdjaa.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhiZ3RxdnB3eGVjYXJmeXFkamFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1NzM5ODksImV4cCI6MjA4NzE0OTk4OX0.CZZD91RxPBafHvpIxHWcQnQJZqPw32iqsGeuUoeMuOg"
);
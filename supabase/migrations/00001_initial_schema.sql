-- DriveWithGuide Initial Schema
-- This creates all tables, RLS policies, and triggers for the MVP

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUM TYPES
-- ============================================

CREATE TYPE user_role AS ENUM ('traveler', 'provider', 'admin');
CREATE TYPE provider_type AS ENUM ('driver', 'guide', 'both');
CREATE TYPE verification_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'paid', 'in_progress', 'completed', 'cancelled');
CREATE TYPE trip_status AS ENUM ('scheduled', 'started', 'completed', 'cancelled');
CREATE TYPE vehicle_type AS ENUM ('sedan', 'suv', 'van', 'jeep', 'coaster', 'hiace');
CREATE TYPE pricing_type AS ENUM ('per_day', 'per_trip', 'per_hour');
CREATE TYPE notification_type AS ENUM ('booking', 'review', 'system', 'trip');

-- ============================================
-- PROFILES TABLE
-- Extends Supabase auth.users
-- ============================================

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'traveler',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- PROVIDERS TABLE
-- Driver/guide profiles
-- ============================================

CREATE TABLE providers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_type provider_type NOT NULL,
  bio TEXT,
  languages TEXT[] NOT NULL DEFAULT '{}',
  specializations TEXT[] NOT NULL DEFAULT '{}',
  experience_years INTEGER NOT NULL DEFAULT 0,
  verification_status verification_status NOT NULL DEFAULT 'pending',
  is_active BOOLEAN NOT NULL DEFAULT false,
  average_rating DECIMAL(2,1) NOT NULL DEFAULT 0,
  total_reviews INTEGER NOT NULL DEFAULT 0,
  total_trips INTEGER NOT NULL DEFAULT 0,
  location_city TEXT NOT NULL,
  location_region TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE(user_id)
);

-- Indexes
CREATE INDEX idx_providers_location ON providers(location_city, location_region);
CREATE INDEX idx_providers_status ON providers(verification_status, is_active);
CREATE INDEX idx_providers_rating ON providers(average_rating DESC);
CREATE INDEX idx_providers_type ON providers(provider_type);

-- RLS for providers
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Approved providers are viewable by everyone"
  ON providers FOR SELECT
  USING (verification_status = 'approved' AND is_active = true);

CREATE POLICY "Providers can view own profile regardless of status"
  ON providers FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all providers"
  ON providers FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Users can insert own provider profile"
  ON providers FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own provider profile"
  ON providers FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can update any provider"
  ON providers FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- VEHICLES TABLE
-- ============================================

CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  vehicle_type vehicle_type NOT NULL,
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  color TEXT NOT NULL,
  license_plate TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  features TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE(provider_id)
);

-- RLS for vehicles
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vehicles are viewable by everyone"
  ON vehicles FOR SELECT
  USING (true);

CREATE POLICY "Providers can manage own vehicle"
  ON vehicles FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

-- ============================================
-- PROVIDER DOCUMENTS TABLE
-- For verification uploads
-- ============================================

CREATE TABLE provider_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL, -- 'cnic', 'license', 'vehicle_registration', etc.
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES profiles(id)
);

CREATE INDEX idx_provider_documents_provider ON provider_documents(provider_id);

-- RLS for provider_documents
ALTER TABLE provider_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Providers can view own documents"
  ON provider_documents FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all documents"
  ON provider_documents FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Providers can upload own documents"
  ON provider_documents FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can update documents"
  ON provider_documents FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================
-- PROVIDER PRICING TABLE
-- ============================================

CREATE TABLE provider_pricing (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  pricing_type pricing_type NOT NULL,
  base_price DECIMAL(10,2) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_provider_pricing_provider ON provider_pricing(provider_id);

-- RLS for provider_pricing
ALTER TABLE provider_pricing ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Pricing is viewable by everyone"
  ON provider_pricing FOR SELECT
  USING (true);

CREATE POLICY "Providers can manage own pricing"
  ON provider_pricing FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

-- ============================================
-- PROVIDER AVAILABILITY TABLE
-- ============================================

CREATE TABLE provider_availability (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE(provider_id, date)
);

CREATE INDEX idx_provider_availability_lookup ON provider_availability(provider_id, date, is_available);

-- RLS for provider_availability
ALTER TABLE provider_availability ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Availability is viewable by everyone"
  ON provider_availability FOR SELECT
  USING (true);

CREATE POLICY "Providers can manage own availability"
  ON provider_availability FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

-- ============================================
-- BOOKINGS TABLE
-- ============================================

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  traveler_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  pickup_location TEXT NOT NULL,
  dropoff_location TEXT,
  notes TEXT,
  status booking_status NOT NULL DEFAULT 'pending',
  total_amount DECIMAL(10,2) NOT NULL,
  platform_fee DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_bookings_traveler ON bookings(traveler_id, status);
CREATE INDEX idx_bookings_provider ON bookings(provider_id, status);
CREATE INDEX idx_bookings_dates ON bookings(start_date, end_date);

-- RLS for bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Travelers can view own bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = traveler_id);

CREATE POLICY "Providers can view bookings for them"
  ON bookings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all bookings"
  ON bookings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Travelers can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (auth.uid() = traveler_id);

CREATE POLICY "Travelers can update own pending bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = traveler_id AND status = 'pending');

CREATE POLICY "Providers can update booking status"
  ON bookings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

-- ============================================
-- TRIP LOCATIONS TABLE
-- Real-time GPS tracking
-- ============================================

CREATE TABLE trip_locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  speed DECIMAL(5,2),
  heading DECIMAL(5,2),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_trip_locations_booking ON trip_locations(booking_id, recorded_at DESC);

-- RLS for trip_locations
ALTER TABLE trip_locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Booking participants can view trip locations"
  ON trip_locations FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = booking_id
      AND (b.traveler_id = auth.uid() OR EXISTS (
        SELECT 1 FROM providers p WHERE p.id = b.provider_id AND p.user_id = auth.uid()
      ))
    )
  );

CREATE POLICY "Providers can insert trip locations"
  ON trip_locations FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings b
      JOIN providers p ON p.id = b.provider_id
      WHERE b.id = booking_id AND p.user_id = auth.uid() AND b.status = 'in_progress'
    )
  );

-- ============================================
-- REVIEWS TABLE
-- ============================================

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  provider_response TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE(booking_id)
);

CREATE INDEX idx_reviews_provider ON reviews(provider_id, created_at DESC);

-- RLS for reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT
  USING (true);

CREATE POLICY "Travelers can create reviews for completed bookings"
  ON reviews FOR INSERT
  WITH CHECK (
    auth.uid() = reviewer_id
    AND EXISTS (
      SELECT 1 FROM bookings
      WHERE id = booking_id
      AND traveler_id = auth.uid()
      AND status = 'completed'
    )
  );

CREATE POLICY "Providers can respond to reviews"
  ON reviews FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM providers WHERE id = provider_id AND user_id = auth.uid()
    )
  );

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type notification_type NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  action_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);

-- RLS for notifications
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================
-- LOCATIONS TABLE
-- Reference data for Pakistan destinations
-- ============================================

CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  is_popular BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX idx_locations_popular ON locations(is_popular, name);

-- RLS for locations
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Locations are viewable by everyone"
  ON locations FOR SELECT
  USING (true);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to tables with updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_providers_updated_at
  BEFORE UPDATE ON providers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update provider rating after review
CREATE OR REPLACE FUNCTION update_provider_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE providers
  SET
    average_rating = (
      SELECT COALESCE(AVG(rating)::DECIMAL(2,1), 0)
      FROM reviews
      WHERE provider_id = NEW.provider_id
    ),
    total_reviews = (
      SELECT COUNT(*)
      FROM reviews
      WHERE provider_id = NEW.provider_id
    )
  WHERE id = NEW.provider_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_rating_on_review
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_provider_rating();

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'traveler')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- SEED DATA - Popular Locations
-- ============================================

INSERT INTO locations (name, region, latitude, longitude, is_popular) VALUES
  ('Hunza Valley', 'Gilgit-Baltistan', 36.3167, 74.6500, true),
  ('Skardu', 'Gilgit-Baltistan', 35.2971, 75.6333, true),
  ('Swat Valley', 'Khyber Pakhtunkhwa', 35.2227, 72.3526, true),
  ('Fairy Meadows', 'Gilgit-Baltistan', 35.4167, 74.5833, true),
  ('Naran Kaghan', 'Khyber Pakhtunkhwa', 34.9094, 73.6501, true),
  ('Chitral', 'Khyber Pakhtunkhwa', 35.8518, 71.7865, true),
  ('Gilgit', 'Gilgit-Baltistan', 35.9208, 74.3144, true),
  ('Babusar Pass', 'Khyber Pakhtunkhwa', 35.1589, 74.0308, true),
  ('Deosai Plains', 'Gilgit-Baltistan', 35.0892, 75.4019, true),
  ('Attabad Lake', 'Gilgit-Baltistan', 36.3167, 74.8500, true),
  ('Lahore', 'Punjab', 31.5204, 74.3587, false),
  ('Islamabad', 'Islamabad', 33.6844, 73.0479, false),
  ('Karachi', 'Sindh', 24.8607, 67.0011, false),
  ('Peshawar', 'Khyber Pakhtunkhwa', 34.0151, 71.5249, false);

-- Enable realtime for relevant tables
ALTER PUBLICATION supabase_realtime ADD TABLE trip_locations;
ALTER PUBLICATION supabase_realtime ADD TABLE bookings;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;

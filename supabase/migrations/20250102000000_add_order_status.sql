-- Add status column to orders table
ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'pending';

-- Add check constraint for valid statuses
ALTER TABLE orders ADD CONSTRAINT valid_status 
  CHECK (status IN ('pending', 'preparing', 'ready', 'completed', 'cancelled'));

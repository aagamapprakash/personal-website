/*
  # Personal Website Schema

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text) - project name
      - `description` (text) - one-line description
      - `image_url` (text) - full-bleed image URL
      - `external_link` (text) - link to live project
      - `display_order` (integer) - controls sort order
      - `created_at` (timestamptz)
    - `favorites`
      - `id` (uuid, primary key)
      - `category` (text) - movie, music, or book
      - `title` (text) - title of the work
      - `creator` (text) - artist/director/author
      - `year` (text) - release year
      - `note` (text) - optional one-line note
      - `display_order` (integer) - controls sort order
      - `created_at` (timestamptz)
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text) - sender name
      - `email` (text) - sender email
      - `message` (text) - message body
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Public read access on `projects` and `favorites` (portfolio content)
    - Anonymous insert-only on `contact_messages`
    - No update/delete policies for anonymous users
*/

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  external_link text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view projects"
  ON projects
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (category IN ('movie', 'music', 'book')),
  title text NOT NULL,
  creator text NOT NULL DEFAULT '',
  year text NOT NULL DEFAULT '',
  note text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view favorites"
  ON favorites
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

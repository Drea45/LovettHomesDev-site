CREATE TABLE IF NOT EXISTS partners (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_name varchar(255) NOT NULL,
  representative_name varchar(255) NOT NULL,
  email varchar(255) NOT NULL,
  phone varchar(255) NOT NULL,
  website varchar(255) NOT NULL DEFAULT '',
  skillsets text NOT NULL,
  partnership_interest text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS SIGNATURES(name TEXT NOT NULL, email TEXT NOT NULL, city TEXT NOT NULL, state TEXT NOT NULL);

DELETE FROM SIGNATURES;

INSERT INTO SIGNATURES VALUES ('Casey Martin', 'caseymartin@email.com', 'Yakima', 'WA');
INSERT INTO SIGNATURES VALUES ('Bob Jones', 'bobjones@email.com', 'Atlanta', 'GA');
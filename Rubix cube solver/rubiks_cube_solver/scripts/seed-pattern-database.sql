INSERT INTO pattern_database (pattern_type, pattern_hash, distance) VALUES
('corner_orient', '0000000', 0),
('corner_orient', '1000000', 1),
('corner_orient', '1100000', 2),
('corner_orient', '1110000', 3),
('corner_orient', '1111000', 4),
('corner_orient', '1111100', 5),
('corner_orient', '1111110', 6);

INSERT INTO pattern_database (pattern_type, pattern_hash, distance) VALUES
('edge_orient', '00000000000', 0),
('edge_orient', '10000000000', 1),
('edge_orient', '11000000000', 2),
('edge_orient', '11100000000', 3),
('edge_orient', '11110000000', 4),
('edge_orient', '11111000000', 5),
('edge_orient', '11111100000', 6);

INSERT INTO pattern_database (pattern_type, pattern_hash, distance) VALUES
('e_slice', '0123', 0),
('e_slice', '0132', 1),
('e_slice', '0213', 1),
('e_slice', '1023', 1),
('e_slice', '0321', 2),
('e_slice', '1032', 2),
('e_slice', '2013', 2);

INSERT INTO pattern_database (pattern_type, pattern_hash, distance) VALUES
('corner_perm', '01234567', 0),
('corner_perm', '10234567', 1),
('corner_perm', '02134567', 1),
('corner_perm', '01324567', 1),
('corner_perm', '20134567', 2),
('corner_perm', '12034567', 2),
('corner_perm', '21034567', 3);

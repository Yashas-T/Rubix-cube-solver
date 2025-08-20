CREATE TABLE IF NOT EXISTS cube_states (
    id SERIAL PRIMARY KEY,
    state_hash VARCHAR(200) UNIQUE NOT NULL,
    face_data TEXT NOT NULL,
    is_solved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS solutions (
    id SERIAL PRIMARY KEY,
    cube_state_id INTEGER REFERENCES cube_states(id),
    algorithm_type VARCHAR(50) NOT NULL,
    move_sequence TEXT NOT NULL,
    move_count INTEGER NOT NULL,
    solve_time_ms INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pattern_database (
    id SERIAL PRIMARY KEY,
    pattern_type VARCHAR(50) NOT NULL,
    pattern_hash VARCHAR(100) NOT NULL,
    distance INTEGER NOT NULL,
    UNIQUE(pattern_type, pattern_hash)
);

CREATE TABLE IF NOT EXISTS move_tables (
    id SERIAL PRIMARY KEY,
    table_type VARCHAR(50) NOT NULL,
    state_index INTEGER NOT NULL,
    move_index INTEGER NOT NULL,
    result_state INTEGER NOT NULL,
    UNIQUE(table_type, state_index, move_index)
);

CREATE INDEX IF NOT EXISTS idx_cube_states_hash ON cube_states(state_hash);
CREATE INDEX IF NOT EXISTS idx_solutions_cube_state ON solutions(cube_state_id);
CREATE INDEX IF NOT EXISTS idx_solutions_algorithm ON solutions(algorithm_type);
CREATE INDEX IF NOT EXISTS idx_pattern_db_lookup ON pattern_database(pattern_type, pattern_hash);
CREATE INDEX IF NOT EXISTS idx_move_tables_lookup ON move_tables(table_type, state_index, move_index);

INSERT INTO cube_states (state_hash, face_data, is_solved) VALUES
('solved_state', '000000000,111111111,222222222,333333333,444444444,555555555', TRUE),
('scrambled_1', '012345012,345012345,234501234,501234501,123450123,450123450', FALSE);

INSERT INTO solutions (cube_state_id, algorithm_type, move_sequence, move_count, solve_time_ms) VALUES
(2, 'layer_by_layer', 'F R U R'' U'' F'' R U R'' U'' R U R'' U''', 15, 250),
(2, 'kociemba', 'F R U'' R'' F'' R U R''', 8, 1500);

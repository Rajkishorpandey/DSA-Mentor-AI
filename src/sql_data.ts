export interface TableSql {
  createTable: string;
  indexes: string;
  foreignKeys: string;
  sampleData: string;
}

export const SQL_SCHEMA_SCRIPTS: Record<string, TableSql> = {
  users: {
    createTable: `CREATE TABLE \`users\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`username\` VARCHAR(50) NOT NULL,
  \`email\` VARCHAR(100) NOT NULL,
  \`password_hash\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('STUDENT', 'ADMIN', 'MENTOR') NOT NULL DEFAULT 'STUDENT',
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_users_username\` (\`username\`),
  UNIQUE KEY \`uq_users_email\` (\`email\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE UNIQUE INDEX \`idx_users_email\` ON \`users\` (\`email\` ASC);
CREATE UNIQUE INDEX \`idx_users_username\` ON \`users\` (\`username\` ASC);`,
    foreignKeys: `-- No foreign key references departing from users table.`,
    sampleData: `INSERT INTO \`users\` (\`id\`, \`username\`, \`email\`, \`password_hash\`, \`role\`) VALUES
(1042, 'alice_coder', 'alice@example.com', '$2a$10$R9hkaXupmOnJ49bK8AIdMebB4.D3Bq5rRndO6f2zR9H.B3sN7O/rS', 'STUDENT'),
(1043, 'dmitry_algo', 'dmitry@dsamentor.ai', '$2a$10$X8f2O4pL9qKsDeR3wFvU8eH1eJ2o3n4m5y6z7x8a9b1c2d3e4f5g6', 'MENTOR'),
(1044, 'admin_operations', 'ops@dsamentor.ai', '$2a$10$Z3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c', 'ADMIN');`
  },
  user_profiles: {
    createTable: `CREATE TABLE \`user_profiles\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`target_company\` VARCHAR(100) DEFAULT NULL,
  \`skill_level\` ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED') DEFAULT 'BEGINNER',
  \`streak_count\` INT DEFAULT 0,
  \`max_streak\` INT DEFAULT 0,
  \`experience_points\` INT DEFAULT 0,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_profiles_user\` (\`user_id\`),
  CONSTRAINT \`fk_profiles_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE UNIQUE INDEX \`idx_profiles_user\` ON \`user_profiles\` (\`user_id\` ASC);`,
    foreignKeys: `ALTER TABLE \`user_profiles\` 
  ADD CONSTRAINT \`fk_profiles_user\` 
  FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) 
  ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`user_profiles\` (\`id\`, \`user_id\`, \`target_company\`, \`skill_level\`, \`streak_count\`, \`max_streak\`, \`experience_points\`) VALUES
(98, 1042, 'Google', 'INTERMEDIATE', 5, 12, 1450);`
  },
  problems: {
    createTable: `CREATE TABLE \`problems\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`title\` VARCHAR(150) NOT NULL,
  \`slug\` VARCHAR(150) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`difficulty\` ENUM('EASY', 'MEDIUM', 'HARD') NOT NULL,
  \`category\` VARCHAR(50) NOT NULL,
  \`time_limit_ms\` INT DEFAULT 1000,
  \`memory_limit_mb\` INT DEFAULT 256,
  \`boilerplate_templates\` TEXT NOT NULL,
  \`test_cases_json\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_problems_slug\` (\`slug\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE INDEX \`idx_problems_category\` ON \`problems\` (\`category\` ASC);
CREATE INDEX \`idx_problems_difficulty\` ON \`problems\` (\`difficulty\` ASC);
CREATE UNIQUE INDEX \`idx_problems_slug\` ON \`problems\` (\`slug\` ASC);`,
    foreignKeys: `-- No foreign key references departing from problems table.`,
    sampleData: `INSERT INTO \`problems\` (\`id\`, \`title\`, \`slug\`, \`description\`, \`difficulty\`, \`category\`, \`time_limit_ms\`, \`memory_limit_mb\`, \`boilerplate_templates\`, \`test_cases_json\`) VALUES
(10, 'Climbing Stairs', 'climbing-stairs', 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?', 'EASY', 'DynamicProgramming', 1000, 256, '{"javascript": "function climbStairs(n) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int climbStairs(int n) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "2", "expected": "2"}, {"input": "3", "expected": "3"}]'),
(18, 'Coin Change', 'coin-change', 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.', 'MEDIUM', 'DynamicProgramming', 1000, 256, '{"javascript": "function coinChange(coins, amount) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int coinChange(int[] coins, int amount) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[1,2,5], 11", "expected": "3"}, {"input": "[2], 3", "expected": "-1"}]'),
(25, 'Longest Common Subsequence', 'longest-common-subsequence', 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.', 'MEDIUM', 'DynamicProgramming', 1000, 256, '{"javascript": "function longestCommonSubsequence(text1, text2) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int longestCommonSubsequence(String text1, String text2) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "\\\\"abcde\\\\", \\\\"ace\\\\"", "expected": "3"}, {"input": "\\\\"abc\\\\", \\\\"def\\\\"", "expected": "0"}]'),
(42, 'Reverse a Linked List', 'reverse-linked-list', 'Given the head of a singly linked list, reverse the list, and return the reversed list.', 'EASY', 'LinkedLists', 1000, 256, '{"javascript": "function reverseList(head) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public ListNode reverseList(ListNode head) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[1,2,3,4,5]", "expected": "[5,4,3,2,1]"}]'),
(43, 'Number of Islands', 'number-of-islands', 'Given an m x n 2D binary grid grid which represents a map of \\'1\\'s (land) and \\'0\\'s (water), return the number of islands.', 'MEDIUM', 'Graphs', 1000, 256, '{"javascript": "function numIslands(grid) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int numIslands(char[][] grid) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[[\\"1\\",\\"1\\",\\"0\\",\\"0\\",\\"0\\"],[\\"1\\",\\"1\\",\\"0\\",\\"0\\",\\"0\\"],[\\"0\\",\\"0\\",\\"1\\",\\"0\\",\\"0\\"],[\\"0\\",\\"0\\",\\"0\\",\\"1\\",\\"1\\"]]", "expected": "3"}]');`
  },
  code_submissions: {
    createTable: `CREATE TABLE \`code_submissions\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`problem_id\` BIGINT NOT NULL,
  \`code_snippet\` TEXT NOT NULL,
  \`language\` VARCHAR(20) NOT NULL,
  \`status\` ENUM('ACCEPTED', 'WRONG_ANSWER', 'TIME_LIMIT_EXCEEDED', 'COMPILE_ERROR', 'RUNTIME_ERROR') NOT NULL,
  \`execution_time_ms\` INT DEFAULT 0,
  \`passed_cases\` INT NOT NULL,
  \`total_cases\` INT NOT NULL,
  \`ai_feedback_json\` TEXT DEFAULT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_submissions_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_submissions_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE INDEX \`idx_submissions_user_prob\` ON \`code_submissions\` (\`user_id\` ASC, \`problem_id\` ASC);
CREATE INDEX \`idx_submissions_status\` ON \`code_submissions\` (\`status\` ASC);`,
    foreignKeys: `ALTER TABLE \`code_submissions\` 
  ADD CONSTRAINT \`fk_submissions_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE,
  ADD CONSTRAINT \`fk_submissions_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`code_submissions\` (\`id\`, \`user_id\`, \`problem_id\`, \`code_snippet\`, \`language\`, \`status\`, \`execution_time_ms\`, \`passed_cases\`, \`total_cases\`, \`ai_feedback_json\`) VALUES
(50821, 1042, 42, 'function reverseList(head) {\\n  let prev = null;\\n  let curr = head;\\n  while(curr) {\\n    let nextTemp = curr.next;\\n    curr.next = prev;\\n    prev = curr;\\n    curr = nextTemp;\\n  }\\n  return prev;\\n}', 'javascript', 'ACCEPTED', 14, 15, 15, '{"timeComplexity":"O(N)","spaceComplexity":"O(1)","detectedIssues":[],"overallScorePercentage":100}');`
  },
  dynamic_roadmaps: {
    createTable: `CREATE TABLE \`dynamic_roadmaps\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`focus_category\` VARCHAR(50) NOT NULL,
  \`total_milestones\` INT DEFAULT 0,
  \`is_active\` TINYINT(1) DEFAULT 1,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_roadmap_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE INDEX \`idx_roadmap_user\` ON \`dynamic_roadmaps\` (\`user_id\` ASC);`,
    foreignKeys: `ALTER TABLE \`dynamic_roadmaps\` 
  ADD CONSTRAINT \`fk_roadmap_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`dynamic_roadmaps\` (\`id\`, \`user_id\`, \`title\`, \`focus_category\`, \`total_milestones\`, \`is_active\`) VALUES
(105, 1042, 'FAANG Prep Sprint', 'Dynamic Programming', 5, 1);`
  },
  roadmap_nodes: {
    createTable: `CREATE TABLE \`roadmap_nodes\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`roadmap_id\` BIGINT NOT NULL,
  \`problem_id\` BIGINT NOT NULL,
  \`step_order\` INT NOT NULL,
  \`status\` ENUM('LOCKED', 'AVAILABLE', 'COMPLETED') DEFAULT 'LOCKED',
  \`ai_justification\` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_nodes_roadmap\` FOREIGN KEY (\`roadmap_id\`) REFERENCES \`dynamic_roadmaps\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_nodes_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE INDEX \`idx_nodes_roadmap_order\` ON \`roadmap_nodes\` (\`roadmap_id\` ASC, \`step_order\` ASC);`,
    foreignKeys: `ALTER TABLE \`roadmap_nodes\` 
  ADD CONSTRAINT \`fk_nodes_roadmap\` FOREIGN KEY (\`roadmap_id\`) REFERENCES \`dynamic_roadmaps\` (\`id\`) ON DELETE CASCADE,
  ADD CONSTRAINT \`fk_nodes_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`roadmap_nodes\` (\`id\`, \`roadmap_id\`, \`problem_id\`, \`step_order\`, \`status\`, \`ai_justification\`) VALUES
(301, 105, 10, 1, 'AVAILABLE', 'Establishes recursion to DP translation concepts.'),
(302, 105, 18, 2, 'LOCKED', 'Extends concepts to 1D array dynamic memoizations.'),
(303, 105, 25, 3, 'LOCKED', 'Introduces 2D grid matrix algorithms.');`
  },
  live_chats: {
    createTable: `CREATE TABLE \`live_chats\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`sender\` ENUM('STUDENT', 'AI_MENTOR', 'HUMAN_MENTOR') NOT NULL,
  \`message\` TEXT NOT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_chats_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE INDEX \`idx_chat_user\` ON \`live_chats\` (\`user_id\` ASC, \`created_at\` DESC);`,
    foreignKeys: `ALTER TABLE \`live_chats\` 
  ADD CONSTRAINT \`fk_chats_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`live_chats\` (\`id\`, \`user_id\`, \`sender\`, \`message\`) VALUES
(5001, 1042, 'STUDENT', 'Hello mentor! I am working on 2D DP list sub-sequences today, do you have any tips on grid index boundaries?'),
(5002, 1042, 'AI_MENTOR', 'Hi Alice! When mapping a 2D common subsequence grid, pay careful attention to row index \`i=0\` and column index \`j=0\`. They represent empty strings, which should receive a base score of 0. Always allocate a grid of size \`(M+1) x (N+1)\` to avoid out-of-bounds exceptions.');`
  },
  performance_metrics: {
    createTable: `CREATE TABLE \`performance_metrics\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`category_confidence_json\` TEXT NOT NULL,
  \`frequent_logical_errors\` VARCHAR(255) DEFAULT NULL,
  \`recommended_action_point\` VARCHAR(255) DEFAULT NULL,
  \`last_updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_metrics_user\` (\`user_id\`),
  CONSTRAINT \`fk_metrics_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
    indexes: `CREATE UNIQUE INDEX \`idx_metrics_user\` ON \`performance_metrics\` (\`user_id\` ASC);`,
    foreignKeys: `ALTER TABLE \`performance_metrics\` 
  ADD CONSTRAINT \`fk_metrics_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE;`,
    sampleData: `INSERT INTO \`performance_metrics\` (\`id\`, \`user_id\`, \`category_confidence_json\`, \`frequent_logical_errors\`, \`recommended_action_point\`) VALUES
(201, 1042, '{"Arrays": 85, "LinkedLists": 90, "Trees": 65, "Graphs": 40, "DynamicProgramming": 30, "Backtracking": 50}', 'IndexOutOfBoundsException on graph borders', 'Begin the curated BFS and DFS Tree level traversals, focusing strictly on queue states.');`
  }
};

export const COMPLETE_SQL_DDL_SCRIPT = `-- =======================================================
-- SYSTEM ARCHITECTURE BLUEPRINT: DSA MENTOR AI DATABASE
-- TARGET PLATFORM: MySQL 8.0+ / InnoDB Engine
-- EXPORT GENERATED: 2026-06-19
-- =======================================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS \`performance_metrics\`;
DROP TABLE IF EXISTS \`live_chats\`;
DROP TABLE IF EXISTS \`roadmap_nodes\`;
DROP TABLE IF EXISTS \`dynamic_roadmaps\`;
DROP TABLE IF EXISTS \`code_submissions\`;
DROP TABLE IF EXISTS \`problems\`;
DROP TABLE IF EXISTS \`user_profiles\`;
DROP TABLE IF EXISTS \`users\`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Table structure for table \`users\`
CREATE TABLE \`users\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`username\` VARCHAR(50) NOT NULL,
  \`email\` VARCHAR(100) NOT NULL,
  \`password_hash\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('STUDENT', 'ADMIN', 'MENTOR') NOT NULL DEFAULT 'STUDENT',
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_users_username\` (\`username\`),
  UNIQUE KEY \`uq_users_email\` (\`email\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Table structure for table \`user_profiles\`
CREATE TABLE \`user_profiles\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`target_company\` VARCHAR(100) DEFAULT NULL,
  \`skill_level\` ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED') DEFAULT 'BEGINNER',
  \`streak_count\` INT DEFAULT 0,
  \`max_streak\` INT DEFAULT 0,
  \`experience_points\` INT DEFAULT 0,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_profiles_user\` (\`user_id\`),
  CONSTRAINT \`fk_profiles_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Table structure for table \`problems\`
CREATE TABLE \`problems\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`title\` VARCHAR(150) NOT NULL,
  \`slug\` VARCHAR(150) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`difficulty\` ENUM('EASY', 'MEDIUM', 'HARD') NOT NULL,
  \`category\` VARCHAR(50) NOT NULL,
  \`time_limit_ms\` INT DEFAULT 1000,
  \`memory_limit_mb\` INT DEFAULT 256,
  \`boilerplate_templates\` TEXT NOT NULL,
  \`test_cases_json\` TEXT NOT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_problems_slug\` (\`slug\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Table structure for table \`code_submissions\`
CREATE TABLE \`code_submissions\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`problem_id\` BIGINT NOT NULL,
  \`code_snippet\` TEXT NOT NULL,
  \`language\` VARCHAR(20) NOT NULL,
  \`status\` ENUM('ACCEPTED', 'WRONG_ANSWER', 'TIME_LIMIT_EXCEEDED', 'COMPILE_ERROR', 'RUNTIME_ERROR') NOT NULL,
  \`execution_time_ms\` INT DEFAULT 0,
  \`passed_cases\` INT NOT NULL,
  \`total_cases\` INT NOT NULL,
  \`ai_feedback_json\` TEXT DEFAULT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_submissions_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_submissions_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Table structure for table \`dynamic_roadmaps\`
CREATE TABLE \`dynamic_roadmaps\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`title\` VARCHAR(150) NOT NULL,
  \`focus_category\` VARCHAR(50) NOT NULL,
  \`total_milestones\` INT DEFAULT 0,
  \`is_active\` TINYINT(1) DEFAULT 1,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_roadmap_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Table structure for table \`roadmap_nodes\`
CREATE TABLE \`roadmap_nodes\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`roadmap_id\` BIGINT NOT NULL,
  \`problem_id\` BIGINT NOT NULL,
  \`step_order\` INT NOT NULL,
  \`status\` ENUM('LOCKED', 'AVAILABLE', 'COMPLETED') DEFAULT 'LOCKED',
  \`ai_justification\` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_nodes_roadmap\` FOREIGN KEY (\`roadmap_id\`) REFERENCES \`dynamic_roadmaps\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_nodes_problem\` FOREIGN KEY (\`problem_id\`) REFERENCES \`problems\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Table structure for table \`live_chats\`
CREATE TABLE \`live_chats\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`sender\` ENUM('STUDENT', 'AI_MENTOR', 'HUMAN_MENTOR') NOT NULL,
  \`message\` TEXT NOT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  CONSTRAINT \`fk_chats_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Table structure for table \`performance_metrics\`
CREATE TABLE \`performance_metrics\` (
  \`id\` BIGINT AUTO_INCREMENT,
  \`user_id\` BIGINT NOT NULL,
  \`category_confidence_json\` TEXT NOT NULL,
  \`frequent_logical_errors\` VARCHAR(255) DEFAULT NULL,
  \`recommended_action_point\` VARCHAR(255) DEFAULT NULL,
  \`last_updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`uq_metrics_user\` (\`user_id\`),
  CONSTRAINT \`fk_metrics_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =======================================================
-- INDEX CONFIGURATIONS
-- =======================================================
CREATE UNIQUE INDEX \`idx_users_email\` ON \`users\` (\`email\` ASC);
CREATE UNIQUE INDEX \`idx_users_username\` ON \`users\` (\`username\` ASC);
CREATE UNIQUE INDEX \`idx_profiles_user\` ON \`user_profiles\` (\`user_id\` ASC);
CREATE INDEX \`idx_problems_category\` ON \`problems\` (\`category\` ASC);
CREATE INDEX \`idx_problems_difficulty\` ON \`problems\` (\`difficulty\` ASC);
CREATE UNIQUE INDEX \`idx_problems_slug\` ON \`problems\` (\`slug\` ASC);
CREATE INDEX \`idx_submissions_user_prob\` ON \`code_submissions\` (\`user_id\` ASC, \`problem_id\` ASC);
CREATE INDEX \`idx_submissions_status\` ON \`code_submissions\` (\`status\` ASC);
CREATE INDEX \`idx_roadmap_user\` ON \`dynamic_roadmaps\` (\`user_id\` ASC);
CREATE INDEX \`idx_nodes_roadmap_order\` ON \`roadmap_nodes\` (\`roadmap_id\` ASC, \`step_order\` ASC);
CREATE INDEX \`idx_chat_user\` ON \`live_chats\` (\`user_id\` ASC, \`created_at\` DESC);
CREATE UNIQUE INDEX \`idx_metrics_user\` ON \`performance_metrics\` (\`user_id\` ASC);
`;

export const SEED_DATA_INSERT_SCRIPT = `-- =======================================================
-- SYSTEM ARCHITECTURE BLUEPRINT: DSA MENTOR AI SEED DATA
-- FOR POPULATING WORKSPACE ENVIRONMENTS
-- =======================================================

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE \`performance_metrics\`;
TRUNCATE TABLE \`live_chats\`;
TRUNCATE TABLE \`roadmap_nodes\`;
TRUNCATE TABLE \`dynamic_roadmaps\`;
TRUNCATE TABLE \`code_submissions\`;
TRUNCATE TABLE \`problems\`;
TRUNCATE TABLE \`user_profiles\`;
TRUNCATE TABLE \`users\`;
SET FOREIGN_KEY_CHECKS = 1;

-- Seed [users]
INSERT INTO \`users\` (\`id\`, \`username\`, \`email\`, \`password_hash\`, \`role\`) VALUES
(1042, 'alice_coder', 'alice@example.com', '$2a$10$R9hkaXupmOnJ49bK8AIdMebB4.D3Bq5rRndO6f2zR9H.B3sN7O/rS', 'STUDENT'),
(1043, 'dmitry_algo', 'dmitry@dsamentor.ai', '$2a$10$X8f2O4pL9qKsDeR3wFvU8eH1eJ2o3n4m5y6z7x8a9b1c2d3e4f5g6', 'MENTOR'),
(1044, 'admin_operations', 'ops@dsamentor.ai', '$2a$10$Z3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c', 'ADMIN');

-- Seed [user_profiles] (dependent on users)
INSERT INTO \`user_profiles\` (\`id\`, \`user_id\`, \`target_company\`, \`skill_level\`, \`streak_count\`, \`max_streak\`, \`experience_points\`) VALUES
(98, 1042, 'Google', 'INTERMEDIATE', 5, 12, 1450);

-- Seed [problems]
INSERT INTO \`problems\` (\`id\`, \`title\`, \`slug\`, \`description\`, \`difficulty\`, \`category\`, \`time_limit_ms\`, \`memory_limit_mb\`, \`boilerplate_templates\`, \`test_cases_json\`) VALUES
(10, 'Climbing Stairs', 'climbing-stairs', 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?', 'EASY', 'DynamicProgramming', 1000, 256, '{"javascript": "function climbStairs(n) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int climbStairs(int n) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "2", "expected": "2"}, {"input": "3", "expected": "3"}]'),
(18, 'Coin Change', 'coin-change', 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.', 'MEDIUM', 'DynamicProgramming', 1000, 256, '{"javascript": "function coinChange(coins, amount) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int coinChange(int[] coins, int amount) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[1,2,5], 11", "expected": "3"}, {"input": "[2], 3", "expected": "-1"}]'),
(25, 'Longest Common Subsequence', 'longest-common-subsequence', 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.', 'MEDIUM', 'DynamicProgramming', 1000, 256, '{"javascript": "function longestCommonSubsequence(text1, text2) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int longestCommonSubsequence(String text1, String text2) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "\\\\"abcde\\\\", \\\\"ace\\\\"", "expected": "3"}, {"input": "\\\\"abc\\\\", \\\\"def\\\\"", "expected": "0"}]'),
(42, 'Reverse a Linked List', 'reverse-linked-list', 'Given the head of a singly linked list, reverse the list, and return the reversed list.', 'EASY', 'LinkedLists', 1000, 256, '{"javascript": "function reverseList(head) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public ListNode reverseList(ListNode head) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[1,2,3,4,5]", "expected": "[5,4,3,2,1]"}]'),
(43, 'Number of Islands', 'number-of-islands', 'Given an m x n 2D binary grid grid which represents a map of \\'1\\'s (land) and \\'0\\'s (water), return the number of islands.', 'MEDIUM', 'Graphs', 1000, 256, '{"javascript": "function numIslands(grid) {\\\\n  // Write solution here\\\\n}", "java": "class Solution {\\\\n    public int numIslands(char[][] grid) {\\\\n        // Write solution here\\\\n    }\\\\n}"}', '[{"input": "[[\\"1\\",\\"1\\",\\"0\\",\\"0\\",\\"0\\"],[\\"1\\",\\"1\\",\\"0\\",\\"0\\",\\"0\\"],[\\"0\\",\\"0\\",\\"1\\",\\"0\\",\\"0\\"],[\\"0\\",\\"0\\",\\"0\\",\\"1\\",\\"1\\"]]", "expected": "3"}]');

-- Seed [code_submissions]
INSERT INTO \`code_submissions\` (\`id\`, \`user_id\`, \`problem_id\`, \`code_snippet\`, \`language\`, \`status\`, \`execution_time_ms\`, \`passed_cases\`, \`total_cases\`, \`ai_feedback_json\`) VALUES
(50821, 1042, 42, 'function reverseList(head) {\\n  let prev = null;\\n  let curr = head;\\n  while(curr) {\\n    let nextTemp = curr.next;\\n    curr.next = prev;\\n    prev = curr;\\n    curr = nextTemp;\\n  }\\n  return prev;\\n}', 'javascript', 'ACCEPTED', 14, 15, 15, '{"timeComplexity":"O(N)","spaceComplexity":"O(1)","detectedIssues":[],"overallScorePercentage":100}');

-- Seed [dynamic_roadmaps]
INSERT INTO \`dynamic_roadmaps\` (\`id\`, \`user_id\`, \`title\`, \`focus_category\`, \`total_milestones\`, \`is_active\`) VALUES
(105, 1042, 'FAANG Prep Sprint', 'Dynamic Programming', 5, 1);

-- Seed [roadmap_nodes]
INSERT INTO \`roadmap_nodes\` (\`id\`, \`roadmap_id\`, \`problem_id\`, \`step_order\`, \`status\`, \`ai_justification\`) VALUES
(301, 105, 10, 1, 'AVAILABLE', 'Establishes recursion to DP translation concepts.'),
(302, 105, 18, 2, 'LOCKED', 'Extends concepts to 1D array dynamic memoizations.'),
(303, 105, 25, 3, 'LOCKED', 'Introduces 2D grid matrix algorithms.');

-- Seed [live_chats]
INSERT INTO \`live_chats\` (\`id\`, \`user_id\`, \`sender\`, \`message\`) VALUES
(5001, 1042, 'STUDENT', 'Hello mentor! I am working on 2D DP list sub-sequences today, do you have any tips on grid index boundaries?'),
(5002, 1042, 'AI_MENTOR', 'Hi Alice! When mapping a 2D common subsequence grid, pay careful attention to row index \`i=0\` and column index \`j=0\`. They represent empty strings, which should receive a base score of 0. Always allocate a grid of size \`(M+1) x (N+1)\` to avoid out-of-bounds exceptions.');

-- Seed [performance_metrics]
INSERT INTO \`performance_metrics\` (\`id\`, \`user_id\`, \`category_confidence_json\`, \`frequent_logical_errors\`, \`recommended_action_point\`) VALUES
(201, 1042, '{"Arrays": 85, "LinkedLists": 90, "Trees": 65, "Graphs": 40, "DynamicProgramming": 30, "Backtracking": 50}', 'IndexOutOfBoundsException on graph borders', 'Begin the curated BFS and DFS Tree level traversals, focusing strictly on queue states.');
`;

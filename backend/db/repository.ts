import fs from 'fs/promises';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import path from 'path';

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STANDARD_USER' | 'PREMIUM_USER';
  solvedCount: number;
  accuracy: number;
  streak: number;
  status: 'ACTIVE' | 'SUSPENDED';
  joinedDate: string;
}

export interface Problem {
  id: string;
  title: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  starterBoilerplate: {
    javascript: string;
    python: string;
    java: string;
  };
  exampleInputs: { input: string; output: string }[];
}

export interface TopicConfig {
  name: string;
  level: number;
  targetHours: number;
  unlockThreshold: string;
}

/**
 * Solid, generic JSON-backed Repository utilizing:
 * 1. Single Responsibility Principle (SRP) for file serialization.
 * 2. Asynchronous performance design (no blocking synchronous I/O).
 * 3. Atomic Writes strategy (writes to temporary file, then renames) to prevent file corruption under load.
 */
export class JSONRepository<T extends { id?: string; name?: string }> {
  private filePath: string;
  private tempPath: string;
  private memoryCache: T[] = [];
  private isLoaded = false;

  constructor(filePath: string, private defaultSeed: T[]) {
    this.filePath = filePath;
    this.tempPath = `${filePath}.tmp`;
    
    // Synchronous boot-up directory prep
    const dir = path.dirname(filePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
  }

  /**
   * Safe asynchronous loading of contents
   */
  async load(): Promise<T[]> {
    if (this.isLoaded) return this.memoryCache;

    try {
      if (!existsSync(this.filePath)) {
        await this.persist(this.defaultSeed);
        this.memoryCache = [...this.defaultSeed];
        this.isLoaded = true;
        return this.memoryCache;
      }

      const raw = await fs.readFile(this.filePath, 'utf-8');
      this.memoryCache = JSON.parse(raw);
      this.isLoaded = true;
    } catch (err) {
      console.error(`Repository read failure on ${this.filePath}. Restoring baseline seeds.`, err);
      await this.persist(this.defaultSeed);
      this.memoryCache = [...this.defaultSeed];
      this.isLoaded = true;
    }

    return this.memoryCache;
  }

  /**
   * Atomically save data to disk (Write temp file -> system rename)
   * This is a critical security and persistence mechanism preventing partial/corrupted writes.
   */
  private async persist(data: T[]): Promise<void> {
    const raw = JSON.stringify(data, null, 2);
    // Write atomically to temporary file first
    await fs.writeFile(this.tempPath, raw, 'utf-8');
    // Atomic filesystem rename operation
    await fs.rename(this.tempPath, this.filePath);
  }

  async getAll(): Promise<T[]> {
    await this.load();
    return this.memoryCache;
  }

  async find(predicate: (item: T) => boolean): Promise<T | null> {
    await this.load();
    return this.memoryCache.find(predicate) || null;
  }

  async insert(item: T): Promise<T> {
    await this.load();
    this.memoryCache.unshift(item);
    await this.persist(this.memoryCache);
    return item;
  }

  async update(predicate: (item: T) => boolean, mapper: (item: T) => T): Promise<T | null> {
    await this.load();
    const index = this.memoryCache.findIndex(predicate);
    if (index === -1) return null;

    this.memoryCache[index] = mapper(this.memoryCache[index]);
    await this.persist(this.memoryCache);
    return this.memoryCache[index];
  }

  async delete(predicate: (item: T) => boolean): Promise<boolean> {
    await this.load();
    const initialLen = this.memoryCache.length;
    this.memoryCache = this.memoryCache.filter(item => !predicate(item));
    
    if (this.memoryCache.length === initialLen) return false;

    await this.persist(this.memoryCache);
    return true;
  }
}

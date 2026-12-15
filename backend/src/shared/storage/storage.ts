export interface FileStorage {
  save(file: Buffer, extension: string): Promise<string>;
  remove(url: string): Promise<void>;
}

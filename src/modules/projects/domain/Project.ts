export class Project {
  constructor(
    public name: string,
    public normalizedName: string
  ) {
    if (!name) throw new Error('Project name is required');
  }
}
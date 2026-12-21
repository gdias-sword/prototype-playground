export function touchedPrototype(files: string[]): string | null {
  const paths = new Set(
    files.flatMap((file) => {
      const match = /^app\/(?!api\/)([a-z0-9-]+\/[a-z0-9-]+)\//.exec(file);
      return match ? [`/${match[1]}`] : [];
    }),
  );
  return paths.size === 1 ? [...paths][0] : null;
}

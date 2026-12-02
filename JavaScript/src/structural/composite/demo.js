import { Directory, File } from './file-system.js';

export function main() {
  const project = new Directory('project')
    .add(new File('README.md', 1_200))
    .add(new File('package.json', 900))
    .add(new Directory('src').add(new File('app.js', 2_400)).add(new Directory('util').add(new File('strings.js', 800))));

  project.render().forEach((line) => console.log(line));
  console.log(`Files: ${project.countFiles()}, total size: ${project.sizeInBytes} B`);
}

if (import.meta.main) main();

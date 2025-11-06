import fs from 'fs';
import path from 'path';

import * as sass from 'sass';

const __dirname = path.resolve();

const getComponents = () => {
  let allComponents = [];
  const types = ['atoms', 'molecules'];

  types.forEach((type) => {
    const basePath = path.join(__dirname, 'src', type);
    if (!fs.existsSync(basePath)) return;

    const allFiles = fs
      .readdirSync(basePath)
      .filter((file) => file.endsWith('.scss'))
      .map((file) => ({
        input: path.join(basePath, file),
        output: path.join(
          __dirname,
          'dist',
          type,
          file.replace('.scss', '.css'),
        ),
      }));

    allComponents = [...allComponents, ...allFiles];
  });

  return allComponents;
};

const compileSass = (inputPath, outputPath) => {
  try {
    const result = sass.compile(inputPath, {
      style: 'expanded',
      loadPaths: [
        path.join(__dirname, 'node_modules'),
        path.join(__dirname, 'src'),
      ],
    });

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, result.css);
    console.log(`Compiled: ${inputPath} → ${outputPath}`);
  } catch (err) {
    console.error(`Error compiling ${inputPath}\n`, err.message);
  }
};

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });

compileSass(
  path.join(__dirname, 'src/global.scss'),
  path.join(__dirname, 'dist/global.css'),
);

getComponents().forEach(({ input, output }) => compileSass(input, output));

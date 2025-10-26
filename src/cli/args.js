const parseArgs = () => {
  const args = process.argv.slice(2);
  const result = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) {
      const propName = args[i].slice(2);
      const value = args[i + 1];

      if (!value || value.startsWith('--')) {
        result.push(`${propName} is true`);
      } else {
        result.push(`${propName} is ${value}`);
        i++;
      }
    }
  }

  console.log(result.join(', '));
};

parseArgs();


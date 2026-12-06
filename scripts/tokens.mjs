import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import scss from 'postcss-scss';
import valueParser from 'postcss-value-parser';
import { files } from './files.mjs';

export function violations(source, from = 'fixture.scss') {
  const errors = [];
  const root = scss.parse(source, { from });
  const check = (value, line, property = '') => {
    valueParser(value).walk((node) => {
      if (
        node.type === 'word' &&
        (/^#[\da-f]{3,8}$/i.test(node.value) ||
          (/^-?(?:\d*\.)?\d+(?:[a-z%]+)?$/i.test(node.value) &&
            !['0', '100%', '0%'].includes(node.value) &&
            !(
              /^grid|^flex|^order$/.test(property) &&
              /^\d+(?:fr)?$/.test(node.value)
            )))
      ) {
        errors.push(`${from}:${line}: untokenized value ${node.value}`);
      }
      if (
        node.type === 'function' &&
        ['rgb', 'rgba', 'hsl', 'hsla', 'oklch', 'cubic-bezier'].includes(
          node.value,
        )
      )
        errors.push(`${from}:${line}: untokenized ${node.value}`);
    });
  };
  root.walkDecls((decl) => {
    check(decl.value, decl.source.start.line, decl.prop);
    if (
      /^(color|background-color|border-color|font-size|font-weight|line-height|letter-spacing|opacity|z-index|box-shadow)$/.test(
        decl.prop,
      ) &&
      !/^(var\(|token\(|\$|inherit$|initial$|unset$|none$|normal$|currentcolor$|transparent$|0$)/i.test(
        decl.value,
      )
    )
      errors.push(
        `${from}:${decl.source.start.line}: ${decl.prop} requires a token`,
      );
    if (
      /^(font-family|background|background-color|color|border(?:-.+)?|outline(?:-.+)?|box-shadow|text-shadow)$/.test(
        decl.prop,
      )
    ) {
      valueParser(decl.value).walk((node) => {
        if (node.type === 'function' && ['token', 'url'].includes(node.value))
          return false;
        if (
          ['word', 'string'].includes(node.type) &&
          !/^(?:--|\$|0$|none$|auto$|inherit$|initial$|unset$|currentcolor$|transparent$|solid$|dashed$|dotted$|double$|inset$|outset$)/i.test(
            node.value,
          )
        )
          errors.push(
            `${from}:${decl.source.start.line}: ${decl.prop} contains untokenized ${node.value}`,
          );
      });
    }
  });
  root.walkAtRules((rule) => {
    if (['media', 'container'].includes(rule.name))
      check(rule.params, rule.source.start.line);
  });
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = files('styles')
    .filter(
      (file) =>
        file.endsWith('.scss') && file !== 'styles/abstracts/_tokens.scss',
    )
    .flatMap((file) => violations(readFileSync(file, 'utf8'), file));
  if (errors.length) throw new Error(errors.join('\n'));
  process.stdout.write('SCSS token validation passed.\n');
}

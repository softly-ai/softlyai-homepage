import classnames from "classnames";

export function buildClassName(baseClassName: string, obj: Record<string, any>) {
  const classNames: string[] = [];
  Object.entries(obj).forEach(([key, value]) => {
    if (value) {
      classNames.push(key);
    }
  });

  const className = classnames(classNames.join(", "));

  if (!baseClassName) {
    return className;
  }

  return className.concat(" ", baseClassName);
}

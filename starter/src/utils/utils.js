export function separateCamelCase(str) {
  const separated = str.replace(/([a-z])([A-Z])/g, "$1 $2");
  return separated.charAt(0).toUpperCase() + separated.slice(1);
}

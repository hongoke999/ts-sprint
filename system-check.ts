// system-check.ts

type Component =
  | string
  | number
  | { type: 'sensor'; status: string }
  | { type: 'motor'; speed: number }
  | null;

function getComponentInfo(component: Component): string {
  if (component === null) {
    return 'Unknown Object Component';
  }

  if (typeof component === 'string') {
    return `Component ID: ${component}`;
  }

  if (typeof component === 'number') {
    return `Component Value: ${component}`;
  }

  if (typeof component === 'object' && component !== null) {
    if ('type' in component) {
      if (component.type === 'sensor') {
        return `Sensor Status: ${component.status}`;
      } else if (component.type === 'motor') {
        return `Motor Speed: ${component.speed}`;
      } else {
        return 'Invalid Component Type';
      }
    } else {
      return 'Unknown Object Component';
    }
  }

  return 'Invalid Component Type';
}

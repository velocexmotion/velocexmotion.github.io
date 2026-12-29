import { AdapterRegistry, createAdapter } from 'velocex/adapters';

const adapter = createAdapter({
  id: 'motion-target',
  name: 'Motion target',
  category: 'motion',
  capabilities: ['animation-target'],
  supports: (value): value is HTMLElement => value instanceof HTMLElement,
  connect: element => element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 })
});

const registry = new AdapterRegistry();
registry.register(adapter);
const matches = registry.findByCapability('animation-target');
console.log(matches.map(match => match.id));
registry.clear();

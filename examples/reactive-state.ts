import { computed, signal } from 'velocex/core';

const quantity = signal(2);
const total = computed(() => quantity.value * 12, [quantity]);

quantity.value = 3;
console.log(total.value);

total.dispose();
quantity.dispose();

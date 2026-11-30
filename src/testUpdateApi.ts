import { updateProductPrice } from './updateApi';

async function test() {
    await updateProductPrice(1, 899);
}

test().catch(console.error);
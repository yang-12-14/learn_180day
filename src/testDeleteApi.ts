import { deletePost } from './deleteApi';

async function test() {
    await deletePost(1);
}

test().catch(console.error);
// import { Indexer, ZgFile } from '@0glabs/0g-ts-sdk';
// import { ethers } from 'ethers';

// // Initialize provider and signer
// const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
// const signer = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

// // Initialize indexer
// const indexer = new Indexer(process.env.INDEXER_URL!);

// // Assume filePath is the local path to the uploaded file
// const zgFile = await ZgFile.fromFilePath(filePath);
// const [tree, errTree] = await zgFile.merkleTree();
// if (errTree) throw errTree;

// // Upload the file
// const [txHash, errUpload] = await indexer.upload(zgFile, process.env.RPC_URL!, signer);
// if (errUpload) throw errUpload;

// const root = tree.rootHash();
// console.log('Upload complete • root:', root, '• txHash:', txHash);
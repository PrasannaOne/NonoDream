import { parentPort } from 'node:worker_threads';
import v8 from 'node:v8';

let messageHandler = null;
globalThis.self = {
  addEventListener(type, handler) {
    if (type === 'message') messageHandler = handler;
  },
  postMessage(message) {
    parentPort.postMessage({
      ...message,
      __workerMemory: {
        heapUsedBytes: process.memoryUsage().heapUsed,
        heapTotalBytes: process.memoryUsage().heapTotal,
        rssBytes: process.memoryUsage().rss,
        heapLimitBytes: v8.getHeapStatistics().heap_size_limit
      }
    });
  }
};

await import('../../web-port/puzzle-worker.js');
parentPort.on('message', data => {
  parentPort.postMessage({ __started: true, id: data?.id });
  messageHandler?.({ data });
});

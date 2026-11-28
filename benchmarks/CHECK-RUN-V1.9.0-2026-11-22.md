
> nonodream@1.9.0 check
> find web-port tests benchmarks simulations -name '*.js' -print0 | xargs -0 -n1 node --check && node --check service-worker.js


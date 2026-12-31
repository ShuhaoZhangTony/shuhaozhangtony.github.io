## introduction

The [Shuhao Zhang Research Group](../../team.html#research-group) studies LLM inference systems at Huazhong University of Science and Technology (HUST) in Wuhan, China. Based in the [Cluster and Grid Computing Lab (CGCL)](https://grid.hust.edu.cn/sysgk/zzjg.htm), our work on AI infrastructure spans request scheduling, memory management and inference on Ascend processors.

## native

Our group develops **GenNova**, an LLM inference engine for Ascend. We trace requests from admission through batching and token generation to understand how scheduling affects latency under concurrent loads.

## open

We maintain this **open-source platform** with community contributors. We adapt upstream vLLM for Ascend, implement runtime plugins and publish benchmarks and tools for reproducing experiments.

## bid

### BidKV · Which request should the server pause?

Requests that share a prompt can share KV cache blocks. Pausing the longest request may free very little space. BidKV estimates how much cache each request would release and weighs it against the cost of interrupting that request, using its progress and preemption history.

In the SC 2026 paper’s experiment with Llama-3.1-8B-Instruct and ShareGPT traces, BidKV **cut 95th-percentile time to first token by over 90%** compared with the native vLLM policy. The paper also evaluates the method on SGLang.

[Study and test conditions ↗](https://sc26.conference-program.com/presentation/?id=pap1108&sess=sess210)  ·  [Paper code ↗](https://github.com/CGCL-codes/BidKV)

## latch

### LatchMoE · What if the experts do not all fit in memory?

A mixture-of-experts model uses only a subset of its experts at each step. LatchMoE keeps weights in host memory and reuses fixed slots on the device. It loads only missing experts into these slots, keeping their addresses stable as the weights change.

Li Changwu (李昶吾) and Chen Debin (陈德斌) implemented the vLLM-HUST offloading plugin under the supervision of Shuhao Zhang. Functional validation on Ascend covers one device with TP1 and PIECEWISE graph execution.

[Ascend plugin and validation scope ↗](https://vllm-hust.sage.org.ai/plugins.html#latchmoe)  ·  [GPU implementation ↗](https://github.com/Li-changwu/LatchMoE-GPU)

## flow

### Multi-turn inference · Who runs during a tool call?

While a request waits for a tool, releasing its cache can help a queued request start sooner. The original request may then have to repeat work. We are studying how to align task dependencies in SAGE with batching and cache events in GenNova to measure the effect on end-to-end completion time.

[SAGE project ↗](https://sage.org.ai/)  ·  [Inference systems course](../../intro-to-llm-inference-engines.html)

## people

[Shuhao Zhang](../../en.html) is a professor and PhD supervisor in the School of Computer Science and Technology at Huazhong University of Science and Technology (HUST). He was named a HUST Excellent Young Scholar and a Huawei Donghu Young Scholar in 2025.

His research spans LLM inference systems, stream processing and dynamic retrieval. He led the development of [GenNova](https://gennova.sage.org.ai/), an LLM inference engine for Ascend processors. His team studies how request scheduling and memory management can reduce response times under heavy load.

He has published [more than 60 papers](../../publications.html). His work has appeared at leading conferences including SC, USENIX ATC, SIGMOD, VLDB, ICDE, ICML and NeurIPS, and in journals including Nature Communications, IEEE TPDS and IEEE TKDE.

He leads a research task under China’s National Science and Technology Major Project program. He has received funding from the NSFC Excellent Young Scientists Fund (Overseas) and the NSFC Research Fund for International Excellent Young Scientists (RFIS-II).

[Profile](../../en.html) · [Group](../../team.html) · [IntelliStream](https://lab.sage.org.ai/#hust) · [HUST faculty directory](http://faculty.hust.edu.cn/ZHANG_SHUHAO/en/index.htm)

## join

### Students and interns

We welcome prospective master's and PhD students and long-term interns. Send a CV or link to your code and describe a systems problem you would like to investigate.

### Industry collaborations

We work on deployment on Ascend, long-context memory use and serving latency under load. To discuss an evaluation, tell us about your model, hardware, typical requests and performance targets.

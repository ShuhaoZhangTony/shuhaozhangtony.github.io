## introduction

[华中科技大学张书豪课题组](../team.html#research-group)依托[集群与网格计算湖北省重点实验室（CGCL）](https://grid.hust.edu.cn/sysgk/zzjg.htm)，研究大模型推理系统。我们从请求调度和显存管理入手，让大模型在国产算力上高效运行，缩短高负载下的推理等待时间。

## native

课题组面向昇腾处理器自主研发的**大模型推理引擎**。从请求进入队列、合批到逐步生成，我们追踪每个阶段的等待时间，研究怎样在并发负载下更快地返回结果。

## open

课题组与社区共同维护的**开源推理平台**。在上游 vLLM 基础上开展昇腾硬件适配、运行时插件开发和性能评测，公开可复核的实现与测试方法。

## bid

### BidKV · 显存紧张时，先暂停哪个请求？

多个请求可以共享同一段提示词的 KV 缓存。此时，暂停最长的请求未必能腾出最多显存。BidKV 先估算每个请求能释放多少缓存，再根据执行进度和过去的中断次数估计恢复代价，选择暂停对象。

在 SC 2026 论文的 Llama-3.1-8B-Instruct 和 ShareGPT 测试中，与 vLLM 原生策略相比，**首个词元的等待时间（P95）缩短了 90% 以上**。论文同时在 SGLang 上验证了这一方法。

[会议摘要与实验条件 ↗](https://sc26.conference-program.com/presentation/?id=pap1108&sess=sess210)  ·  [论文代码 ↗](https://github.com/CGCL-codes/BidKV)

## latch

### LatchMoE · 放不下全部专家权重，怎么推理？

混合专家模型每次只用到一部分专家。LatchMoE 把权重存放在主机内存中，在设备上保留有限的固定槽位。路由选中的专家已驻留就直接复用，缺失时再按需加载，换入权重时槽位地址保持稳定。

李昶吾、陈德斌在张书豪指导下，为 vLLM-HUST 实现了专家权重卸载插件。目前，昇腾版的功能验证范围为单卡 TP1、PIECEWISE 模式。

[昇腾插件介绍与验证范围 ↗](https://vllm-hust.sage.org.ai/plugins.html#latchmoe)  ·  [GPU 版代码 ↗](https://github.com/Li-changwu/LatchMoE-GPU)

## flow

### 多轮推理 · 模型在等工具，排队的请求能否先执行？

调用检索或外部工具时，模型需要等待结果。此时释放缓存可以让下一个请求提前开始，但原请求恢复时可能需要重算。课题组正在研究如何把 SAGE 的任务依赖与 GenNova 的合批、缓存事件对齐，衡量一次调度对整条推理流程的影响。

[SAGE 项目主页 ↗](https://sage.org.ai/)  ·  [推理系统课程](../intro-to-llm-inference-engines.html)

## people

华中科技大学计算机科学与技术学院教授、博士生导师，华中卓越青年学者、华为东湖青年学者。

[张书豪](../)主要研究大模型推理系统、流处理与动态检索。他带领团队研发了面向昇腾的推理引擎 [GenNova](https://gennova.sage.org.ai/)，重点研究如何通过请求调度和显存管理缩短高并发下的推理等待时间。

他已发表[学术论文 60 余篇](../publications.html)，其中多篇发表于 SC、USENIX ATC、SIGMOD、VLDB、ICDE、ICML、NeurIPS 等顶级会议和 Nature Communications、IEEE TPDS、IEEE TKDE 等期刊。

他主持国家科技重大专项课题，入选国家自然科学基金优秀青年科学基金项目（海外），获国家自然科学基金外国优秀青年学者研究基金（RFIS-II）资助。

[个人主页](../) · [团队培养](../team.html) · [IntelliStream](https://lab.sage.org.ai/#hust) · [学院教师主页](http://faculty.hust.edu.cn/ZHANG_SHUHAO/zh_CN/index.htm)

## join

### 研究生与实习生

欢迎申请硕士、博士和长期实习。来信请附简历或代码链接，介绍一个你想做的系统问题。报考华中科技大学时可选择计算机系统结构方向。

### 产业合作

如果您在评估国产算力部署、长上下文显存占用或高并发推理延迟，欢迎来信介绍模型、硬件、典型请求和目标指标，便于共同确定测试方案。
